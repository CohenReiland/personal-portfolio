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

  const Icon = copied ? Check : Mail;

  return (
    <button
      type="button"
      onClick={handleClick}
      className="flex h-12 cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-accent px-5.5 text-[15px] font-semibold text-background transition-opacity hover:opacity-90"
    >
      <Icon size={18} aria-hidden="true" />
      {copied ? "Email copied" : "Email"}
    </button>
  );
}
