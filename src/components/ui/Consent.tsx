"use client";

import Script from "next/script";
import { useSyncExternalStore } from "react";
import { CONSENT_KEY } from "@/lib/analytics";

const GA = process.env.NEXT_PUBLIC_GA_ID;

const subscribe = (cb: () => void) => {
  window.addEventListener("consent", cb);
  return () => window.removeEventListener("consent", cb);
};
const read = () => {
  try {
    return localStorage.getItem(CONSENT_KEY) ?? "unset";
  } catch {
    return "unset";
  }
};

function save(value: "granted" | "denied") {
  const before = read();
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {}
  // A reload is the clean way to unload analytics after consent is withdrawn
  if (before === "granted" && value === "denied") location.reload();
  else window.dispatchEvent(new Event("consent"));
}

export default function Consent() {
  const choice = useSyncExternalStore(subscribe, read, () => "server");
  if (!GA || choice === "server") return null;

  return (
    <>
      {choice === "granted" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA}');`}
          </Script>
        </>
      )}
      {choice === "unset" ? (
        <section aria-label="Cookie consent" className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl rounded-xl border border-white/20 bg-surface p-5">
          <p className="text-sm">May we use Google Analytics cookies to measure visits and demo requests?</p>
          <div className="mt-4 flex gap-3">
            <button type="button" onClick={() => save("granted")} className="rounded-lg bg-blue px-5 py-2 text-sm font-semibold text-white">Accept</button>
            <button type="button" onClick={() => save("denied")} className="rounded-lg border border-white/30 px-5 py-2 text-sm font-semibold">Decline</button>
          </div>
        </section>
      ) : (
        <button type="button" onClick={() => save(choice === "granted" ? "denied" : "granted")} className="mx-auto block pb-6 text-xs text-muted underline">
          {choice === "granted" ? "Turn analytics off" : "Turn analytics on"}
        </button>
      )}
    </>
  );
}
