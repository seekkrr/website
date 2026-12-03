"use client";

import { Suspense, useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { CircleCheck, Info, Loader2, SearchX, WifiOff } from "lucide-react";
import { Button, Input } from "@/components/ui";
import { ApiError, getInstagramDeletionStatus } from "@/lib/api";
import { siteConfig } from "@/lib/config/site";

type Result =
  | { kind: "idle" }
  | { kind: "loading"; code: string }
  | { kind: "done"; code: string; doneAt: string | null }
  | { kind: "no_data"; code: string; requestedAt: string | null }
  | { kind: "not_found"; code: string }
  | { kind: "error"; code: string };

const TIMEOUT_MS = 15_000;

/** Codes look like IG1A2B3C4D5E6F; people paste them with spaces or in lowercase. */
function normalizeCode(raw: string): string {
  return raw.replace(/\s+/g, "").toUpperCase().slice(0, 64);
}

/** "3 December 2026", in the viewer's time zone. The API sends UTC, sometimes without an offset. */
function formatDate(iso: string | null): string | null {
  if (!iso) return null;
  const trimmed = iso.trim().replace(/(\.\d{3})\d+/, "$1");
  const hasZone = /(z|[+-]\d{2}:?\d{2})$/i.test(trimmed);
  const date = new Date(hasZone ? trimmed : `${trimmed}Z`);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

/**
 * Looks up an Instagram data-deletion request by the confirmation code Meta gave
 * the person. Meta links here as /data-deletion?code=XXXX, so a code in the URL
 * is checked straight away.
 */
export function DeletionStatusChecker() {
  return (
    <Suspense fallback={<Checker initialCode="" />}>
      <CheckerFromUrl />
    </Suspense>
  );
}

function CheckerFromUrl() {
  const code = useSearchParams().get("code") ?? "";
  return <Checker initialCode={code} />;
}

function Checker({ initialCode }: { initialCode: string }) {
  const [input, setInput] = useState(() => normalizeCode(initialCode));
  const [inputError, setInputError] = useState<string>();
  const [result, setResult] = useState<Result>({ kind: "idle" });
  // Only the newest lookup may set the result; the last code looked up is
  // kept so the URL update below doesn't trigger a second lookup.
  const latest = useRef(0);
  const lastCode = useRef<string | null>(null);

  const check = useCallback(async (code: string) => {
    const id = ++latest.current;
    lastCode.current = code;
    setResult({ kind: "loading", code });

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const { request } = await getInstagramDeletionStatus(code, { signal: controller.signal, cache: "no-store" });
      if (id !== latest.current) return;
      if (request.status === "no_data") {
        setResult({ kind: "no_data", code, requestedAt: request.requested_at });
      } else {
        setResult({ kind: "done", code, doneAt: request.done_at ?? request.requested_at });
      }
    } catch (err) {
      if (id !== latest.current) return;
      setResult(err instanceof ApiError && err.status === 404 ? { kind: "not_found", code } : { kind: "error", code });
    } finally {
      clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    const code = normalizeCode(initialCode);
    if (code && code !== lastCode.current) void check(code);
  }, [initialCode, check]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const code = normalizeCode(input);
    setInput(code);
    if (!code) {
      latest.current++; // drop any lookup still in flight
      setResult({ kind: "idle" });
      setInputError("Enter the confirmation code you were given.");
      return;
    }
    setInputError(undefined);
    void check(code);
    // Keep the address shareable: /data-deletion?code=<code>.
    window.history.replaceState(null, "", `?code=${encodeURIComponent(code)}`);
  };

  const loading = result.kind === "loading";

  return (
    <div className="rounded-[24px] border-[3px] border-black bg-theme-beige p-5 [box-shadow:6px_6px_0_var(--color-yellow-accent)] sm:p-8">
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-1.5">
        <label htmlFor="deletion-code" className="font-jakarta text-[15px] font-semibold text-black">
          Confirmation code
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input
            id="deletion-code"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g. IG1A2B3C4D5E6F"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            maxLength={64}
            aria-invalid={inputError ? true : undefined}
            aria-describedby={inputError ? "deletion-code-error" : "deletion-code-hint"}
            className="sm:flex-1"
          />
          <Button type="submit" disabled={loading} className="h-12 shrink-0 sm:min-w-[160px]">
            {loading ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> : null}
            {loading ? "Checking" : "Check status"}
          </Button>
        </div>
        {inputError ? (
          <p id="deletion-code-error" role="alert" className="text-[13px] font-medium leading-snug text-red-700">
            {inputError}
          </p>
        ) : (
          <p id="deletion-code-hint" className="text-[13px] leading-snug text-black/60">
            Meta gives you this code when you ask Instagram or Facebook to delete your data.
          </p>
        )}
      </form>

      <div role="status" aria-live="polite">
        {result.kind !== "idle" && (
          <div className="mt-5">
            <ResultView result={result} onRetry={check} />
          </div>
        )}
      </div>
    </div>
  );
}

function ResultView({ result, onRetry }: { result: Result; onRetry: (code: string) => void }) {
  switch (result.kind) {
    case "idle":
      return null;
    case "loading":
      return (
        <p className="flex items-center gap-2 text-[15px] text-black/70">
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          Checking {result.code}…
        </p>
      );
    case "done": {
      const date = formatDate(result.doneAt);
      return (
        <ResultBox icon={<CircleCheck className="h-6 w-6 text-theme-green" aria-hidden="true" />} title={date ? `Deleted on ${date}` : "Deleted"}>
          We deleted the Instagram data linked to request {result.code}.
        </ResultBox>
      );
    }
    case "no_data": {
      const date = formatDate(result.requestedAt);
      return (
        <ResultBox icon={<Info className="h-6 w-6 text-theme-green" aria-hidden="true" />} title="We had no Instagram data for this request">
          There was nothing to delete for request {result.code}
          {date ? `, received on ${date}` : ""}.
        </ResultBox>
      );
    }
    case "not_found":
      return (
        <ResultBox icon={<SearchX className="h-6 w-6 text-red-700" aria-hidden="true" />} title="We couldn't find that code">
          Check that {result.code} matches the code you were given, or email{" "}
          <a href={`mailto:${siteConfig.email}`} className="font-semibold underline underline-offset-2">
            {siteConfig.email}
          </a>
          .
        </ResultBox>
      );
    case "error":
      return (
        <ResultBox icon={<WifiOff className="h-6 w-6 text-red-700" aria-hidden="true" />} title="We couldn't check right now">
          <span className="block">Check your connection and try again in a moment.</span>
          <Button variant="outline" size="sm" className="mt-3" onClick={() => onRetry(result.code)}>
            Try again
          </Button>
        </ResultBox>
      );
  }
}

function ResultBox({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border-2 border-black bg-white p-4">
      <span className="mt-0.5 shrink-0">{icon}</span>
      <div>
        <p className="font-jakarta text-[17px] font-bold leading-snug text-black">{title}</p>
        <div className="mt-1 text-[15px] leading-relaxed text-black/75">{children}</div>
      </div>
    </div>
  );
}
