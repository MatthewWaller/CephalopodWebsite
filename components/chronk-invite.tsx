"use client"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import { ArrowUpRight, Check, Copy } from "lucide-react"
import { Section } from "@/components/chronk-page"
import { C_APP_STORE_URL, C_INVITE_TOKENS, C_NAME } from "@/lib/chronk"

const LIVE = C_APP_STORE_URL !== ""
// Same normalization as the app (Account/Invites.swift): uppercased, letters and digits only.
const CODE_RE = /^[A-Z0-9]{6,12}$/

const button =
  "inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"

export default function ChronkInvite() {
  const raw = (useSearchParams().get("code") ?? "").trim().toUpperCase()
  const code = CODE_RE.test(raw) ? raw : ""
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard can be blocked; the code is on screen to type instead.
    }
  }

  return (
    <>
      <Section title="Your invite code">
        {code ? (
          <div className="flex flex-col items-center gap-4 text-center">
            <p
              className="font-mono text-4xl md:text-5xl font-bold tracking-[0.2em] text-foreground select-all"
              aria-label={`Invite code ${code.split("").join(" ")}`}
            >
              {code}
            </p>
            <button type="button" onClick={copy} className={`${button} border border-muted text-foreground hover:bg-muted/40`}>
              {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
              {copied ? "Copied" : "Copy code"}
            </button>
            {/* Universal links don't fire when a page is opened from the same site or typed in,
                so offer the app's own scheme as a fallback for people who already have it. */}
            <a href={`chronk://invite?code=${code}`} className="text-secondary underline underline-offset-2">
              Already have {C_NAME}? Open the invite in the app
            </a>
          </div>
        ) : (
          <p>
            This link is missing its invite code. Ask your friend to send the invite again, or get the code from them
            and enter it in the app.
          </p>
        )}
      </Section>

      <Section title="What you both get">
        <p>
          {C_NAME} is a timer, clock, alarm and stopwatch with faces worth watching, and a Studio where you describe
          a face and it gets built for you. When you sign in with this invite, you and your friend each get{" "}
          {C_INVITE_TOKENS} Studio tokens and three faces you can’t get any other way.
        </p>
      </Section>

      <Section title="How to use it">
        <ol className="list-decimal pl-6 space-y-2">
          <li>Get {C_NAME} on your iPhone or iPad.</li>
          <li>Open this link again, or go to Home › Enter an Invite Code{code ? ` and type ${code}` : ""}.</li>
          <li>Sign in. The tokens and faces arrive right away.</li>
        </ol>
        <p>Invites are for people new to {C_NAME}, and each person can use one.</p>
        <div className="flex justify-center pt-2">
          {LIVE ? (
            <a
              href={C_APP_STORE_URL}
              aria-label={`Download ${C_NAME} on the App Store`}
              className={`${button} bg-primary text-primary-foreground hover:bg-primary/90`}
            >
              Download on the App Store <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          ) : (
            <p className="text-center">{C_NAME} is coming soon to the App Store. Keep this link: it will still work.</p>
          )}
        </div>
      </Section>
    </>
  )
}
