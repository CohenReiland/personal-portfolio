"use client";
import { useState } from "react";
import { Check, Mail } from "lucide-react";

const EMAIL = "cohen200521@gmail.com";

export default function EmailButton() {
  const [copied, setCopied] = useState(false);

  // Opens the visitor's email app and also copies the address
  const handleClick = () => {
    window.location.href = `mailto:${EMAIL}`;
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleClick}
      className="flex items-center gap-3 px-6 py-3 bg-surface text-foreground rounded-lg hover:bg-border transition-colors w-full sm:w-auto justify-center"
    >
      {copied ? <Check size={22} /> : <Mail size={22} />}
      <span>{copied ? "Email Copied" : "Email"}</span>
    </button>
  );
}
