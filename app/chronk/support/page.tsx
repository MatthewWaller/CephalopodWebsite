import type React from "react"
import ChronkPage, { A, List, Section } from "@/components/chronk-page"
import { C_PLUS_TOKENS, C_STARTER_TOKENS } from "@/lib/chronk"
import { CONTACT_EMAIL } from "@/lib/site"

const mail = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Chronk Support")}`

function Faq({ question, children }: { question: string; children: React.ReactNode }) {
  return (
    <details className="group border-b border-border pb-4">
      <summary className="cursor-pointer list-none flex items-start justify-between gap-4 text-foreground font-semibold">
        <span>{question}</span>
        <span aria-hidden className="text-primary transition-transform group-open:rotate-45">
          +
        </span>
      </summary>
      <div className="mt-3 space-y-3">{children}</div>
    </details>
  )
}

export default function ChronkSupportPage() {
  return (
    <ChronkPage title="Help &" accent="Support" subtitle="Questions, problems or feedback: we read every message.">
      <Section title="Contact us">
        <p>
          Email <A href={mail}>{CONTACT_EMAIL}</A>. The quickest way is from the app: Home › Email Support opens an
          email with your app version, iOS version and device already filled in, which helps us answer faster. You can
          edit any of it before you send.
        </p>
      </Section>

      <Section title="Requirements">
        <List>
          <li>iPhone or iPad</li>
          <li>iOS 27 or iPadOS 27, or later</li>
        </List>
      </Section>

      <Section title="Faces">
        <Faq question="What is a face?">
          <p>
            A face is the animated display you watch while time passes: a piñata that bursts and pulls itself back
            together, a candle that melts, a split-flap clock. Each tab (Timer, Clock, Alarm, Stopwatch) shows the
            face you choose for it.
          </p>
        </Faq>
        <Faq question="How do I change the face on a tab?">
          <p>
            Open Home. Under Showing On, pick a face for each tab. You can also tap a face in the carousel to see it
            running and choose where to use it.
          </p>
        </Faq>
        <Faq question="How do I make my own face?">
          <p>
            Open Home › Create a Face, sign in, and describe what you would like to watch. You can attach photos to
            show what you mean, or to put them in the face. A new face usually takes a few minutes to build. When it
            appears, ask for changes in plain words until you are happy with it.
          </p>
        </Faq>
        <Faq question="Where are my faces saved?">
          <p>
            On your device. Deleting the app deletes the faces you made, so they are not restored on a new device
            unless they come back with a device backup.
          </p>
        </Faq>
      </Section>

      <Section title="Tokens and Chronk Plus">
        <Faq question="What are tokens?">
          <p>
            Studio spends tokens as it works. A new face costs more than a small change, because it takes more work.
            Timers, clocks, alarms, the stopwatch and the faces you already have never use tokens.
          </p>
        </Faq>
        <Faq question="How do I get tokens?">
          <p>
            A new account gets {C_STARTER_TOKENS} free. After that, Chronk Plus adds {C_PLUS_TOKENS} every month at the
            best price per token, or you can buy a pack whenever you need one. Open Home › Tokens.
          </p>
        </Faq>
        <Faq question="How do I cancel Chronk Plus?">
          <p>
            In iOS Settings, tap your name, then Subscriptions, then Chronk. Cancelling stops the next renewal. Tokens
            you already received stay in your account.
          </p>
        </Faq>
        <Faq question="I bought tokens but my balance did not change">
          <p>
            Give it a few seconds, then open Home › Tokens again. If it still looks wrong, tap Restore Purchases. If
            that does not fix it, email us and we will sort it out.
          </p>
        </Faq>
      </Section>

      <Section title="Alarms and timers">
        <Faq question="My alarm or timer did not make a sound">
          <p>
            Chronk needs permission to ring. Open iOS Settings › Apps › Chronk and check that alarms are allowed. With
            that permission, alarms and timers ring even in silent mode or a Focus. Without it, Chronk falls back to
            ordinary notifications, which follow your sound settings.
          </p>
        </Faq>
        <Faq question="Can I run more than one timer?">
          <p>Not yet. Chronk runs one timer at a time, alongside any number of alarms and the stopwatch.</p>
        </Faq>
      </Section>

      <Section title="Your account">
        <Faq question="Do I need an account?">
          <p>
            Only for Studio. Timers, the clock, alarms and the stopwatch work without one.
          </p>
        </Faq>
        <Faq question="How do I delete my account?">
          <p>
            Open Home › Account › Delete Account and confirm with Apple. Your sign-in is removed and unused tokens are
            lost. Faces you made stay on your device. Cancel a Chronk Plus subscription separately, in iOS Settings.
          </p>
        </Faq>
      </Section>
    </ChronkPage>
  )
}
