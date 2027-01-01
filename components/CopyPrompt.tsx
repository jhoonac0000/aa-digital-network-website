"use client";

import { useState } from "react";

export default function CopyPrompt({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="prompt-box">
      <pre>{text}</pre>
      <button type="button" className="btn btn-secondary btn-small" onClick={copy}>
        {copied ? "Copied ✓" : "Copy prompt"}
      </button>
    </div>
  );
}
