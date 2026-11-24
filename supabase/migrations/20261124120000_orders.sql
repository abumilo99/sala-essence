-- Minimal guest order store for Phase 4.
--
-- No customer account and no online payment. One order row holds the delivery details and an
-- immutable snapshot of the items at the moment the order was created. The public may only
-- create an order through create_order(); they cannot read, edit or list orders.
--
-- Status: applied to project bejcsivuktweczfqmuri on 24 Nov 2026.

create type public.order_status as enum (
  'pending_confirmation',
  'confirmed',
  'processing',
  'fulfilled',
  'cancelled'
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  customer_name text not null check (char_length(btrim(customer_name)) between 2 and 120),
  phone text not null check (char_length(phone) between 7 and 30),
  address text not null check (char_length(btrim(address)) between 5 and 300),
  city text not null check (char_length(btrim(city)) between 2 and 100),
  state text check (state is null or char_length(state) <= 100),
  notes text check (notes is null or char_length(notes) <= 500),
  items jsonb not null check (
    jsonb_typeof(items) = 'array' and jsonb_array_length(items) between 1 and 50
  ),
  subtotal_kobo integer not null check (subtotal_kobo > 0),
  delivery_fee_kobo integer check (delivery_fee_kobo is null or delivery_fee_kobo >= 0),
  total_kobo integer not null check (total_kobo > 0),
  status public.order_status not null default 'pending_confirmation',
  payment_status text not null default 'unpaid'
    check (payment_status in ('unpaid', 'paid_on_delivery', 'paid_transfer')),
  is_preview boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint orders_total_matches check (
    total_kobo = subtotal_kobo + coalesce(delivery_fee_kobo, 0)
  )
);

create index orders_status_created_idx on public.orders (status, created_at desc);
create index orders_phone_idx on public.orders (phone);

create trigger orders_set_updated_at
before update on public.orders
for each row execute function public.set_updated_at();

alter table public.orders enable row level security;

-- No public policies: reads and writes are denied. create_order() is the only public entry.
revoke all on public.orders from anon, authenticated;
grant all on public.orders to service_role;

-- ---------------------------------------------------------------------------
-- Public order creation
-- ---------------------------------------------------------------------------

create or replace function public.create_order(payload jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_customer jsonb;
  v_items jsonb;
  v_clean_items jsonb := '[]'::jsonb;

  v_name text;
  v_phone text;
  v_address text;
  v_city text;
  v_state text;
  v_notes text;

  v_item jsonb;
  v_slug text;
  v_item_name text;
  v_size text;
  v_ownership text;
  v_manufacturer text;
  v_quantity_text text;
  v_price_text text;
  v_quantity integer;
  v_unit bigint;
  v_line_total bigint;

  v_subtotal bigint := 0;
  v_reference text;
  v_attempt integer := 0;
  v_created_at timestamptz;
begin
  if payload is null or jsonb_typeof(payload) <> 'object' then
    raise exception 'Invalid order.';
  end if;

  v_customer := payload -> 'customer';
  v_items := payload -> 'items';

  if v_customer is null or jsonb_typeof(v_customer) <> 'object' then
    raise exception 'Delivery details are required.';
  end if;

  v_name := btrim(coalesce(v_customer ->> 'name', ''));
  v_phone := btrim(coalesce(v_customer ->> 'phone', ''));
  v_address := btrim(coalesce(v_customer ->> 'address', ''));
  v_city := btrim(coalesce(v_customer ->> 'city', ''));
  v_state := nullif(btrim(coalesce(v_customer ->> 'state', '')), '');
  v_notes := nullif(btrim(coalesce(v_customer ->> 'notes', '')), '');

  if char_length(v_name) < 2 or char_length(v_name) > 120 then
    raise exception 'Enter a valid name.';
  end if;

  if char_length(regexp_replace(v_phone, '\D', '', 'g')) < 10
     or char_length(regexp_replace(v_phone, '\D', '', 'g')) > 15
     or char_length(v_phone) > 30 then
    raise exception 'Enter a valid phone number.';
  end if;

  if char_length(v_address) < 5 or char_length(v_address) > 300 then
    raise exception 'Enter a valid delivery address.';
  end if;

  if char_length(v_city) < 2 or char_length(v_city) > 100 then
    raise exception 'Enter a valid city.';
  end if;

  if v_state is not null and char_length(v_state) > 100 then
    raise exception 'State is too long.';
  end if;

  if v_notes is not null and char_length(v_notes) > 500 then
    raise exception 'Delivery notes are too long.';
  end if;

  if v_items is null
     or jsonb_typeof(v_items) <> 'array'
     or jsonb_array_length(v_items) < 1
     or jsonb_array_length(v_items) > 50 then
    raise exception 'The order must contain between 1 and 50 items.';
  end if;

  for v_item in select value from jsonb_array_elements(v_items) loop
    if jsonb_typeof(v_item) <> 'object' then
      raise exception 'Invalid order item.';
    end if;

    v_slug := btrim(coalesce(v_item ->> 'slug', ''));
    v_item_name := btrim(coalesce(v_item ->> 'name', ''));
    v_size := nullif(btrim(coalesce(v_item ->> 'size', '')), '');
    v_ownership := coalesce(v_item ->> 'ownership', '');
    v_manufacturer := nullif(btrim(coalesce(v_item ->> 'manufacturer', '')), '');

    if v_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$' or char_length(v_slug) > 100 then
      raise exception 'Invalid order item.';
    end if;

    if char_length(v_item_name) < 1 or char_length(v_item_name) > 200 then
      raise exception 'Invalid order item name.';
    end if;

    if v_size is not null and char_length(v_size) > 50 then
      raise exception 'Invalid item size.';
    end if;

    if v_ownership not in ('own_brand', 'resale') then
      raise exception 'Invalid item ownership.';
    end if;

    if v_ownership = 'resale' and v_manufacturer is null then
      raise exception 'A resale item needs its manufacturer.';
    end if;

    if v_manufacturer is not null and char_length(v_manufacturer) > 120 then
      raise exception 'Invalid manufacturer.';
    end if;

    v_quantity_text := v_item ->> 'quantity';
    if v_quantity_text is null or v_quantity_text !~ '^\d{1,2}$' then
      raise exception 'Invalid item quantity.';
    end if;
    v_quantity := v_quantity_text::integer;
    if v_quantity < 1 or v_quantity > 99 then
      raise exception 'Invalid item quantity.';
    end if;

    v_price_text := v_item ->> 'unit_price_kobo';
    if v_price_text is null or v_price_text !~ '^\d{1,9}$' then
      raise exception 'Invalid item price.';
    end if;
    v_unit := v_price_text::bigint;
    if v_unit < 1 or v_unit > 100000000 then
      raise exception 'Invalid item price.';
    end if;

    v_line_total := v_unit * v_quantity;
    if v_line_total > 1000000000 then
      raise exception 'Order total is too large.';
    end if;

    v_subtotal := v_subtotal + v_line_total;
    if v_subtotal > 1000000000 then
      raise exception 'Order total is too large.';
    end if;

    v_clean_items := v_clean_items || jsonb_build_object(
      'slug', v_slug,
      'name', v_item_name,
      'size', v_size,
      'unit_price_kobo', v_unit,
      'quantity', v_quantity,
      'line_total_kobo', v_line_total,
      'ownership', v_ownership,
      'manufacturer', v_manufacturer
    );
  end loop;

  if v_subtotal <= 0 then
    raise exception 'The order total is invalid.';
  end if;

  loop
    v_attempt := v_attempt + 1;
    v_reference := 'SE-' || to_char(now(), 'YYMMDD') || '-' ||
      lpad((floor(random() * 10000))::integer::text, 4, '0');

    begin
      insert into public.orders (
        reference,
        customer_name,
        phone,
        address,
        city,
        state,
        notes,
        items,
        subtotal_kobo,
        delivery_fee_kobo,
        total_kobo,
        is_preview
      )
      values (
        v_reference,
        v_name,
        v_phone,
        v_address,
        v_city,
        v_state,
        v_notes,
        v_clean_items,
        v_subtotal::integer,
        null,
        v_subtotal::integer,
        true
      )
      returning created_at into v_created_at;

      exit;
    exception when unique_violation then
      if v_attempt >= 10 then
        raise exception 'Could not create an order reference.';
      end if;
    end;
  end loop;

  return jsonb_build_object(
    'reference', v_reference,
    'status', 'pending_confirmation',
    'subtotal_kobo', v_subtotal,
    'created_at', v_created_at
  );
end;
$$;

revoke all on function public.create_order(jsonb) from public;
grant execute on function public.create_order(jsonb) to anon, authenticated, service_role;

notify pgrst, 'reload schema';
