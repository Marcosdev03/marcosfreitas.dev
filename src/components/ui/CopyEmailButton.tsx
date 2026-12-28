"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function CopyEmailButton({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  async function copy() {
    if (timer.current) clearTimeout(timer.current);
    try {
      if (!navigator.clipboard) throw new Error("Clipboard indisponível");
      await navigator.clipboard.writeText(email);
      setState("copied");
      timer.current = setTimeout(() => setState("idle"), 3500);
    } catch {
      setState("error");
    }
  }
  return (
    <div className="copy-wrap">
      <button className="button primary" type="button" onClick={copy}>
        {state === "copied" ? <Check size={17} strokeWidth={1.5} /> : <Copy size={17} strokeWidth={1.5} />}
        {state === "copied" ? "Copiado!" : "Copiar e-mail"}
      </button>
      <span className={state === "copied" ? "sr-only" : "copy-feedback"} role="status">{state === "error" ? <>Não foi possível copiar. <a href={`mailto:${email}`}>{email}</a></> : state === "copied" ? "E-mail copiado." : ""}</span>
    </div>
  );
}
