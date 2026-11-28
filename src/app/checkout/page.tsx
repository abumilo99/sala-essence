import { redirect } from "next/navigation";

export const metadata = {
  title: "Cart",
  robots: { index: false, follow: true },
};

export default function CheckoutPage() {
  redirect("/cart");
}
