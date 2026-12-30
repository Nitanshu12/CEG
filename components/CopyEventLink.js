"use client";

import { useEffect, useState } from "react";
import { LuCheck, LuLink } from "react-icons/lu";

export default function CopyEventLink({ href }) {
  const [copied, setCopied] = useState(false);
  const [manualLink, setManualLink] = useState("");

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2400);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copyLink() {
    const url = new URL(href, window.location.origin).href;
    try {
      await navigator.clipboard.writeText(url);
      setManualLink("");
      setCopied(true);
    } catch {
      setManualLink(url);
    }
  }

  return (
    <>
      <button type="button" className="btn" onClick={copyLink} aria-live="polite">
        {copied ? <LuCheck aria-hidden="true" /> : <LuLink aria-hidden="true" />}
        {copied ? "Link copied" : "Copy link"}
      </button>
      {manualLink && (
        <label>
          Copy this event link
          <input className="input" readOnly value={manualLink} onFocus={(e) => e.target.select()} />
        </label>
      )}
    </>
  );
}
