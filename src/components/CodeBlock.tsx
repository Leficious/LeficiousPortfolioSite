import { useState } from "react";
import type { CodeSnippet } from "../lib/projects";
import { useLanguage } from "../lib/language";

export function CodeBlock({ language, title, code }: CodeSnippet) {
  const { text } = useLanguage();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="slate-folio overflow-hidden border border-[#d4ae73]/48 shadow-[0_18px_44px_rgba(0,0,0,0.74)]">
      <div className="flex items-center justify-between gap-2 border-b border-warm/35 bg-[#120d0a]/94 px-3 py-2 text-[14px] sm:px-4 sm:py-2.5">
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-rubric" aria-hidden="true" />
          <span className="shrink-0 font-numeral text-[12px] font-bold tracking-[0.16em] text-[#e2be84] uppercase sm:text-[12.5px]">
            {language === "cpp" ? "C++" : "PYTHON"}
          </span>
          {title && <span className="truncate font-display italic text-muted-foreground">{title}</span>}
        </div>
        <button
          type="button"
          onClick={copy}
          className="victorian-ticket victorian-ticket-sm shrink-0 cursor-pointer bg-[#1d1510] px-3 py-1 font-numeral text-[12px] font-bold tracking-widest text-[#e2be84] uppercase transition-colors hover:bg-[#c89d62] hover:text-[#120b05]"
        >
          {copied ? text("✓ Copied", "✓ 已复制") : text("Copy", "复制")}
        </button>
      </div>
      <pre className="overflow-x-auto bg-[#0b0806]/90 p-3.5 font-mono text-[0.8rem] leading-relaxed text-[#ece2d0] sm:p-5 sm:text-[0.875rem]">
        <code>{code}</code>
      </pre>
    </div>
  );
}
