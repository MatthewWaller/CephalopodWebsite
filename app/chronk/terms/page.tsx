// Not legal advice: the owner should review this before publishing.
// Facts checked against the app and RevenueCat (Chronk repo): Chronk Plus is one monthly subscription
// that grants tokens each period; token packs are consumable purchases; tokens are spent by Studio in
// proportion to AI usage; a new account gets free starter tokens once; faces are saved on the device.
// Prices and amounts come from lib/chronk.ts. Keep them in step with the app and RevenueCat.
import ChronkPage, { A, List, Section } from "@/components/chronk-page"
import { C_PLUS_PRICE, C_PLUS_TOKENS, C_STARTER_TOKENS } from "@/lib/chronk"
import { CONTACT_EMAIL } from "@/lib/site"

const mail = `mailto:${CONTACT_EMAIL}`

export default function ChronkTermsPage() {
  return (
    <ChronkPage title="Terms of" accent="Use" subtitle="Effective December 4, 2026">
      <section className="space-y-4">
        <p>
          These terms are an agreement between you and Cephalopod Studio LLC (“Cephalopod Studio”, “we”, “us”) for
          the iPhone and iPad app Chronk (the “App”). By downloading or using the App you agree to them. If you do not
          agree, do not use the App.
        </p>
        <p>
          These terms apply in addition to Apple’s{" "}
          <A href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">
            Licensed Application End User License Agreement
          </A>{" "}
          (the “Apple EULA”). Where the two conflict, these terms apply, to the extent the Apple EULA allows. Our{" "}
          <A href="/chronk/privacy">Privacy Policy</A> explains how we handle your information.
        </p>
      </section>

      <Section title="Don’t rely on Chronk alone for anything critical">
        <p>
          Chronk is a timer, clock, alarm and stopwatch. Alarms and timers depend on your device, its settings, its
          battery and iOS, and can fail to sound: for example if alarm or notification permission is off, the volume
          is down, or the device is off. Do not rely on the App as your only reminder for medication, travel, safety
          or anything else where a missed alarm would cause harm.
        </p>
      </Section>

      <Section title="Who can use the App">
        <p>
          Anyone can use the timers, clock, alarms and stopwatch. You must be at least 13 years old to sign in and use
          Studio. If you are under the age of majority where you live, your parent or guardian must agree to these
          terms for you. You may not use the App if the law prohibits you from using it.
        </p>
      </Section>

      <Section title="Your license">
        <p>
          We grant you a personal, non-exclusive, non-transferable, revocable license to use the App on Apple devices
          that you own or control, as the App Store usage rules allow. You may not copy, modify, reverse-engineer,
          resell or redistribute the App, interfere with its servers, or try to get around its security or its token
          system. We and our licensors own the App, including the faces that come with it, and all rights not granted
          here are reserved.
        </p>
      </Section>

      <Section title="Your account">
        <p>
          Studio needs an account, which you create with Sign in with Apple. You are responsible for what happens
          under your account. Tell us at <A href={mail}>{CONTACT_EMAIL}</A> if you think someone else has used it.
          You can delete your account at any time in Home › Account › Delete Account.
        </p>
      </Section>

      <Section title="Studio and the faces you make">
        <p>
          In Studio you describe a face, optionally with photos, and an AI system builds it. Studio uses AI models
          from other companies, and which ones may change.
        </p>
        <List>
          <li>
            <strong className="text-foreground">Your requests and photos:</strong> you are responsible for what you
            send to Studio. Only send photos and other material you have the right to use, and don’t send photos of
            other people without their permission.
          </li>
          <li>
            <strong className="text-foreground">The faces:</strong> as between you and us, the faces you make in
            Studio are yours to use in the App. Because they are made by AI, a face may resemble one made for someone
            else, and we can’t promise that a face is unique or that it can be protected by copyright.
          </li>
          <li>
            <strong className="text-foreground">Results vary:</strong> AI output can be wrong, incomplete or not what
            you had in mind, and a request can fail. Tokens spent on a request are spent whether or not you like the
            result, because the cost to us is the same.
          </li>
          <li>
            <strong className="text-foreground">Acceptable use:</strong> don’t use Studio to make anything illegal,
            hateful, sexually explicit, harassing or infringing, or to try to extract or misuse the AI system itself.
            The AI may decline requests, and we may suspend Studio access for accounts that break these rules.
          </li>
        </List>
      </Section>

      <Section title="Tokens">
        <p>
          Studio spends tokens. The number spent depends on how much work the AI does for each request, so it varies:
          a new face costs more than a small change. Your balance is shown in the App.
        </p>
        <List>
          <li>
            <strong className="text-foreground">Getting tokens:</strong> a new account receives {C_STARTER_TOKENS} free
            tokens once. More come from a Chronk Plus subscription or from token packs bought in the App. We may
            change the free amount, or offer promotions, at any time.
          </li>
          <li>
            <strong className="text-foreground">What tokens are:</strong> tokens are a limited license to use Studio.
            They are not money or property, have no cash value, and cannot be sold, transferred, gifted or exchanged
            for anything outside the App.
          </li>
          <li>
            <strong className="text-foreground">Keeping them:</strong> tokens belong to your account and do not expire
            while your account exists. If you delete your account, unused tokens are lost.
          </li>
          <li>
            <strong className="text-foreground">Changes:</strong> we may change how many tokens a request uses, for
            example when the AI models or their costs change. We will not reduce the number of tokens you already
            hold.
          </li>
        </List>
      </Section>

      <Section title="Chronk Plus and purchases">
        <p>Purchases are made through Apple’s App Store.</p>
        <List>
          <li>
            <strong className="text-foreground">Chronk Plus:</strong> a subscription at {C_PLUS_PRICE} (prices may vary
            by region) that adds {C_PLUS_TOKENS} tokens to your account at the start of each billing period. The price
            is shown in the App before you buy, in your local currency. Payment is charged to your Apple ID when you
            confirm the purchase.
          </li>
          <li>
            <strong className="text-foreground">Auto-renewal:</strong> the subscription renews automatically each
            month at the same price unless you turn off auto-renew at least 24 hours before the end of the current
            period. Your Apple ID is charged for the renewal within the 24 hours before the period ends.
          </li>
          <li>
            <strong className="text-foreground">Managing and cancelling:</strong> manage or cancel your subscription in
            your Apple ID settings (iOS Settings › your name › Subscriptions). Cancelling stops the next renewal.
            Tokens you already received stay in your account. Deleting the App or your account does not cancel a
            subscription.
          </li>
          <li>
            <strong className="text-foreground">Token packs:</strong> one-time purchases that add a fixed number of
            tokens to your account. They are consumed as you use Studio and cannot be restored once spent.
          </li>
          <li>
            <strong className="text-foreground">Refunds:</strong> Apple handles all payments and refunds. You can
            request a refund at <A href="https://reportaproblem.apple.com">reportaproblem.apple.com</A>. If Apple
            refunds a purchase, we may remove the tokens that purchase added.
          </li>
          <li>
            <strong className="text-foreground">Price changes:</strong> if the subscription price changes, Apple will
            tell you in advance and, where required, ask you to agree before renewing at the new price.
          </li>
        </List>
      </Section>

      <Section title="Ending these terms">
        <p>
          You can stop using the App and delete your account at any time. We may suspend or end your access to Studio
          if you break these terms, or if we stop offering the App or a feature. If we shut Studio down for good while
          you hold purchased tokens, we will give at least 30 days’ notice in the App so you can use them. The
          sections on tokens, disclaimers, limitation of liability and governing law survive the end of these terms.
        </p>
      </Section>

      <Section title="Changes to the App and these terms">
        <p>
          We may change the App and these terms. If a change to the terms is significant, we will tell you in the App
          before it takes effect. If you keep using the App after a change takes effect, the new terms apply.
        </p>
      </Section>

      <Section title="Disclaimers">
        <p className="uppercase text-base">
          The App is provided “as is” and “as available”. To the fullest extent the law allows, we disclaim all
          warranties, express or implied, including merchantability, fitness for a particular purpose, accuracy and
          non-infringement. We do not promise that the App will be uninterrupted or error-free, that an alarm or timer
          will always sound, or that Studio will produce a particular result.
        </p>
      </Section>

      <Section title="Limitation of liability">
        <p className="uppercase text-base">
          To the fullest extent the law allows, Cephalopod Studio will not be liable for any indirect, incidental,
          special, consequential or punitive damages, or for any loss of data, profits or goodwill, arising from your
          use of the App, including a missed alarm or timer. Our total liability for any claim about the App is
          limited to the greater of the amount you paid us for the App in the 12 months before the claim, or USD 50.
        </p>
        <p>
          Some places do not allow these exclusions or limits, so some of them may not apply to you. Nothing in these
          terms limits rights you have as a consumer that cannot be waived by contract.
        </p>
      </Section>

      <Section title="Indemnity">
        <p>
          You agree to compensate us for claims, losses and costs (including reasonable legal fees) that come from
          material you send to Studio or from your breach of these terms, to the extent the law allows.
        </p>
      </Section>

      <Section title="Governing law">
        <p>
          These terms are governed by the laws of the State of Texas, United States, without regard to its
          conflict-of-laws rules. Disputes will be resolved in the state or federal courts located in Travis County,
          Texas, unless the law where you live gives you the right to bring a claim in your local courts.
        </p>
      </Section>

      <Section title="Apple">
        <p>
          These terms are between you and Cephalopod Studio, not Apple. Apple is not responsible for the App or its
          content, has no obligation to provide maintenance or support for it, and is not responsible for any claims
          about it, including product liability, legal or regulatory claims, or intellectual property claims. If the
          App fails to meet an applicable warranty, you may notify Apple, and Apple will refund the purchase price, if
          any; Apple has no other warranty obligation. You confirm that you are not in a country subject to a US
          Government embargo and are not on a US Government list of prohibited or restricted parties. Apple and its
          subsidiaries are third-party beneficiaries of these terms and may enforce them against you.
        </p>
      </Section>

      <Section title="Contact">
        <p>
          Cephalopod Studio LLC · <A href={mail}>{CONTACT_EMAIL}</A> · 5900 Balcones Dr Ste 100, Austin, Texas
          78731-4298, United States
        </p>
      </Section>
    </ChronkPage>
  )
}
