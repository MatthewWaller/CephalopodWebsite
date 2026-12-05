import { Suspense } from "react"
import ChronkPage from "@/components/chronk-page"
import ChronkInvite from "@/components/chronk-invite"

// The invite link the app shares: https://www.cephalopod.studio/chronk/invite/?code=ABCD2345.
// With the app installed, iOS opens it straight into Chronk (apple-app-site-association in
// public/.well-known); everyone else lands here and sees the code plus the way to get the app.
export default function ChronkInvitePage() {
  return (
    <ChronkPage title="You’re" accent="Invited" subtitle="A friend wants to make wild timers with you.">
      <Suspense fallback={null}>
        <ChronkInvite />
      </Suspense>
    </ChronkPage>
  )
}
