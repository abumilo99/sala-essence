"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { createBrowserSupabase } from "@/lib/supabase/client";

type Mode = "loading" | "verify" | "enroll" | "error";

export function MfaForm({ email }: { email: string }) {
  const router = useRouter();
  const started = useRef(false);
  const [mode, setMode] = useState<Mode>("loading");
  const [factorId, setFactorId] = useState<string | null>(null);
  const [qrCode, setQrCode] = useState<string | null>(null);
  const [secret, setSecret] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    let cancelled = false;

    async function prepare() {
      try {
        const supabase = createBrowserSupabase();
        const { data, error: listError } = await supabase.auth.mfa.listFactors();

        if (cancelled) return;
        if (listError) {
          setMode("error");
          setError("Could not load your security settings. Check your connection and reload.");
          return;
        }

        const factors = data?.totp ?? [];
        const verified = factors.find((factor) => factor.status === "verified");

        if (verified) {
          setFactorId(verified.id);
          setMode("verify");
          return;
        }

        for (const factor of factors) {
          await supabase.auth.mfa.unenroll({ factorId: factor.id });
        }

        const { data: enrolled, error: enrollError } = await supabase.auth.mfa.enroll({
          factorType: "totp",
          friendlyName: `Sala Essence admin (${email})`,
        });

        if (cancelled) return;
        if (enrollError || !enrolled?.totp) {
          setMode("error");
          setError("Could not start the authenticator setup. Reload the page and try again.");
          return;
        }

        setFactorId(enrolled.id);
        setQrCode(enrolled.totp.qr_code);
        setSecret(enrolled.totp.secret);
        setMode("enroll");
      } catch {
        if (!cancelled) {
          setMode("error");
          setError("Could not reach the sign-in service. Check your connection and reload.");
        }
      }
    }

    void prepare();

    return () => {
      cancelled = true;
    };
  }, [email]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const clean = code.replace(/\D/g, "");
    if (!factorId || clean.length !== 6) {
      setError("Enter the six digit code from your authenticator app.");
      return;
    }

    setBusy(true);
    try {
      const supabase = createBrowserSupabase();
      const { data: challenge, error: challengeError } = await supabase.auth.mfa.challenge({
        factorId,
      });

      if (challengeError || !challenge) {
        setError("Could not start the check. Try again.");
        return;
      }

      const { error: verifyError } = await supabase.auth.mfa.verify({
        factorId,
        challengeId: challenge.id,
        code: clean,
      });

      if (verifyError) {
        setError("That code did not work. Wait for a new code and try again.");
        setCode("");
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Could not reach the sign-in service. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  if (mode === "loading") {
    return <p className="mt-8 text-sm text-muted">Checking your security settings...</p>;
  }

  if (mode === "error") {
    return (
      <div className="mt-8 space-y-4">
        <p role="alert" className="rounded-md border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </p>
        <Button type="button" variant="outline" onClick={() => window.location.reload()}>
          Reload
        </Button>
      </div>
    );
  }

  return (
    <div className="mt-8">
      {mode === "enroll" && qrCode ? (
        <div className="mb-6 space-y-4">
          <p className="text-sm leading-relaxed text-muted">
            Scan this code with Google Authenticator, Authy or any authenticator app. It is not
            shown again after setup.
          </p>
          {/* The QR code is a data URI returned by Supabase; it needs no optimisation. */}
          <Image
            src={qrCode}
            alt="Two-step verification QR code"
            width={192}
            height={192}
            unoptimized
            className="mx-auto h-48 w-48 rounded-md border border-line bg-white p-2"
          />
          <div className="rounded-md border border-line bg-sand px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              Or type this key
            </p>
            <p className="mt-1 break-all font-mono text-sm">{secret}</p>
          </div>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-wide text-muted">
            Six digit code
          </span>
          <input
            type="text"
            name="code"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9]*"
            maxLength={6}
            required
            value={code}
            onChange={(event) => setCode(event.target.value)}
            className="mt-2 w-full rounded-md border border-line bg-white px-4 py-3 text-center font-mono text-2xl tracking-[0.4em] outline-none transition-colors focus:border-black"
            placeholder="000000"
          />
        </label>

        {error ? (
          <p role="alert" className="rounded-md border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
            {error}
          </p>
        ) : null}

        <Button type="submit" disabled={busy} className="w-full">
          {busy ? "Checking..." : mode === "enroll" ? "Turn on two-step verification" : "Verify"}
        </Button>
      </form>
    </div>
  );
}
