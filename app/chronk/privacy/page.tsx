// Not legal advice: the owner should review this before publishing.
// Facts checked against the app and its server (Chronk repo):
// - Timers, alarms, the stopwatch and faces are saved on the device only (UserDefaults and
//   Application Support/Faces). No analytics, ads or crash-reporting SDK; Firebase Analytics is off.
// - Sign in with Apple through Firebase Authentication, only needed for Studio (App/Account/Account.swift).
// - Purchases and the token balance are kept by RevenueCat, under a random ID until sign-in.
// - Studio sends the request, attached photos, the face's code and pictures of the face through our
//   server (functions/index.js) to the AI provider (Anthropic today; the app's own text names no
//   provider, so one can be swapped). The server stores none of that; it logs the
//   account ID, usage counts and tokens charged.
// - While the app is off screen, Studio sends the face's code and the photos it uses to our server
//   (functions/render.js), which draws it and returns pictures and layout measurements. Nothing is
//   stored; it logs the account ID, how many pictures were asked for and how long it took.
// - The support email fields come from App/Account/Support.swift.
// To confirm before publishing: Anthropic's current data-use and retention terms, and Firebase's
// sign-in log retention.
import ChronkPage, { A, List, Section } from "@/components/chronk-page"
import { C_STARTER_TOKENS } from "@/lib/chronk"
import { CONTACT_EMAIL } from "@/lib/site"

const mail = `mailto:${CONTACT_EMAIL}`

export default function ChronkPrivacyPage() {
  return (
    <ChronkPage title="Privacy" accent="Policy" subtitle="Effective December 5, 2026">
      <section className="space-y-4">
        <p>
          This policy explains how the iPhone and iPad app Chronk (listed on the App Store as “Timer, Clock, Alarm:
          Chronk”) handles your information. The app is made by Cephalopod Studio LLC (“Cephalopod Studio”), which is
          the controller of the personal information described here. “We” and “us” mean Cephalopod Studio.
        </p>
        <p>
          Questions or requests: <A href={mail}>{CONTACT_EMAIL}</A>. Postal address: Cephalopod Studio LLC, 5900
          Balcones Dr Ste 100, Austin, Texas 78731-4298, United States.
        </p>
      </section>

      <Section title="The short version">
        <List>
          <li>
            Timers, the clock, alarms and the stopwatch work without an account, and what you set stays on your device.
          </li>
          <li>
            Studio, where you describe a face and an AI builds it, needs you to sign in with Apple. What you send to
            Studio (your words, any photos you attach, and the face being worked on) goes through our server to an
            AI provider, currently Anthropic, to build the face.
          </li>
          <li>Purchases are handled by Apple. RevenueCat keeps track of what you bought and your token balance.</li>
          <li>There is no advertising, no analytics and no tracking across other apps or websites.</li>
          <li>We don’t sell your information.</li>
        </List>
      </Section>

      <Section title="What stays on your device">
        <p>
          Your timers, alarms, stopwatch laps, the faces you have (including ones made in Studio and the photos used in
          them) and your choice of face for each tab are saved in the app’s own storage on your iPhone or iPad. We
          can’t see them and Chronk doesn’t upload them, except as described under “Studio” below. Deleting the app
          deletes them.
        </p>
        <p>
          If you back up your device to iCloud, Apple may include this data in your backup. That is handled by Apple
          under Apple’s privacy policy, not by us.
        </p>
      </Section>

      <Section title="If you sign in">
        <p>
          Signing in is only needed for Studio. It uses Sign in with Apple, and the account is kept for us by Google
          Firebase Authentication. We receive:
        </p>
        <List>
          <li>an identifier for your Apple account that is unique to Chronk;</li>
          <li>
            your email address, or the private relay address Apple creates if you choose to hide your email;
          </li>
          <li>your name, if you choose to share it.</li>
        </List>
        <p>
          Firebase also records the time and IP address of sign-ins for security. We use your account to know whose
          tokens to spend when you use Studio, and to give a new account its {C_STARTER_TOKENS} free tokens once.
        </p>
      </Section>

      <Section title="Studio">
        <p>
          When you ask Studio to make or change a face, the app sends the following through our server to the AI
          provider that builds the face. That is currently Anthropic. If we add or change providers, we will update
          this page first.
        </p>
        <List>
          <li>what you typed;</li>
          <li>any photos you attached to the request;</li>
          <li>the face being worked on: its code, and pictures of how it currently looks, so the AI can check its work.</li>
        </List>
        <p>
          Our server passes this along and does not keep it. It records only your account ID, how much the request
          used, and how many tokens it cost. Anthropic processes the content for us under its{" "}
          <A href="https://www.anthropic.com/legal/commercial-terms">commercial terms</A>, which say it does not use
          it to train its models. Anthropic may keep requests for a limited time for safety and to prevent abuse. See
          the <A href="https://www.anthropic.com/legal/privacy">Anthropic Privacy Policy</A>.
        </p>
        <p>
          While Chronk is off your screen, your device can’t draw a face to check it. So Studio can keep working, the
          app sends the face’s code, and any photos used in it, to our server, which draws it and sends back pictures
          and measurements. Our server does not keep the face, the photos or the pictures. It records only your
          account ID and how long the drawing took.
        </p>
        <p>
          Photos you attach are also saved on your device with the face, so the face can show them. Please don’t send
          Studio anything you wouldn’t want processed this way, such as photos of other people without their
          permission.
        </p>
      </Section>

      <Section title="Invites">
        <p>
          If you sign in, we create an invite code for your account so you can invite friends. When an invite is
          accepted, we record which account invited which, and how many of your invites have been rewarded, so the
          tokens and faces go to the right people. These records are kept with Google Cloud Firestore and are linked
          to your account ID, not your name or email. Your friend sees nothing about you beyond the link you sent.
        </p>
      </Section>

      <Section title="Purchases and tokens">
        <p>
          Apple processes all payments. We never see your payment details. We use RevenueCat to record purchases and to
          keep your token balance. RevenueCat receives your purchase history from Apple and an ID for you: a random one
          until you sign in, then your account ID. When Studio spends tokens, our server tells RevenueCat how many.
        </p>
      </Section>

      <Section title="Alarms and notifications">
        <p>
          Alarms and timer alerts are scheduled on your device by iOS. Chronk asks for permission to ring alarms, or to
          send notifications if alarm access is off. Nothing about your alarms leaves your device.
        </p>
      </Section>

      <Section title="What we don’t do">
        <List>
          <li>We don’t show ads or use advertising services.</li>
          <li>We don’t use analytics services to follow what you do in the app.</li>
          <li>We don’t track you across other apps or websites.</li>
          <li>We don’t sell or rent your information.</li>
        </List>
      </Section>

      <Section title="Who we share information with">
        <p>Only the companies that help us run Chronk, and only what each needs:</p>
        <List>
          <li>
            <strong className="text-foreground">Google</strong> (Firebase Authentication for sign-in, Cloud Firestore
            for invite records, and the cloud server that relays Studio requests): <A href="https://firebase.google.com/support/privacy">Firebase privacy</A>.
          </li>
          <li>
            <strong className="text-foreground">Anthropic</strong> (the AI that builds faces in Studio):{" "}
            <A href="https://www.anthropic.com/legal/privacy">Anthropic Privacy Policy</A>.
          </li>
          <li>
            <strong className="text-foreground">RevenueCat</strong> (purchases and token balance):{" "}
            <A href="https://www.revenuecat.com/privacy">RevenueCat Privacy Policy</A>.
          </li>
          <li>
            <strong className="text-foreground">Apple</strong> (Sign in with Apple and payments):{" "}
            <A href="https://www.apple.com/legal/privacy/">Apple Privacy Policy</A>.
          </li>
        </List>
        <p>
          We may also disclose information if the law requires it, or to protect the rights and safety of our users or
          ourselves.
        </p>
      </Section>

      <Section title="Where your information is stored">
        <p>
          Our service providers store and process information in the United States and other countries where they
          operate. If you are outside the United States, your information is transferred there under the safeguards
          those providers have in place.
        </p>
      </Section>

      <Section title="Why we use it (legal bases)">
        <List>
          <li>
            <strong className="text-foreground">To provide what you asked for:</strong> signing you in, building faces
            in Studio, and delivering purchases and tokens.
          </li>
          <li>
            <strong className="text-foreground">Our legitimate interests:</strong> keeping the service secure and
            preventing abuse, such as someone claiming the free tokens many times.
          </li>
          <li>
            <strong className="text-foreground">Legal obligations:</strong> keeping records of purchases for tax and
            accounting.
          </li>
        </List>
      </Section>

      <Section title="How long we keep it">
        <List>
          <li>Your account and invite records: until you delete your account.</li>
          <li>Studio requests: not kept by us. Our usage records (account ID, amounts and tokens charged) are kept for up to 90 days.</li>
          <li>Purchase records: for as long as the law requires for tax and accounting.</li>
        </List>
      </Section>

      <Section title="Deleting your account">
        <p>
          You can delete your account at any time in Home › Account › Delete Account. This removes your sign-in from
          our systems, deletes your invite code and records, and ends Chronk’s Sign in with Apple link. Unused tokens
          are lost. Faces you made stay on your
          device until you delete them or the app.
        </p>
        <p>
          One thing is kept: a scrambled marker showing that your Apple account has already received its free
          tokens and used an invite, so those can’t be claimed again by deleting and recreating an account. The
          marker can’t be turned back into your Apple ID and holds nothing else.
        </p>
        <p>
          Deleting your account does not cancel a Chronk Plus subscription; cancel it in your Apple ID settings. Your
          RevenueCat purchase record is not deleted automatically. To have it deleted, email{" "}
          <A href={mail}>{CONTACT_EMAIL}</A>.
        </p>
      </Section>

      <Section title="Your rights">
        <p>
          Depending on where you live, you may have the right to see, correct, export or delete the personal
          information we hold about you, and to object to or restrict how we use it. To use any of these rights, email{" "}
          <A href={mail}>{CONTACT_EMAIL}</A>. You also have the right to complain to your local data protection
          authority.
        </p>
      </Section>

      <Section title="Children">
        <p>
          Chronk’s timers, clock and alarms can be used by anyone and collect nothing. You must be at least 13 years
          old to sign in and use Studio. If you believe a child under 13 has created an account, email us and we will
          delete it.
        </p>
      </Section>

      <Section title="Contacting support">
        <p>
          If you email us, or use Home › Email Support in the app, we receive only what you send. The in-app email is
          pre-filled with your app version, iOS version and device model, which you can edit or delete before sending.
          We use your message only to reply to you.
        </p>
      </Section>

      <Section title="Security">
        <p>
          Information is encrypted in transit. Chronk ships with no AI key on your device; Studio requests are
          authorized by your sign-in. No system is perfectly secure, but we work to protect your information and will
          tell you if a breach affects you, as the law requires.
        </p>
      </Section>

      <Section title="Changes">
        <p>
          If this policy changes, we will post the new version here and update the effective date. If a change is
          significant, we will tell you in the app before it takes effect.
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
