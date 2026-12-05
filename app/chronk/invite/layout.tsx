import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "You're invited - Chronk",
  description: "A friend invited you to Chronk. Sign in with their invite and you each get 50 tokens and three extra faces.",
}

export default function ChronkInviteLayout({ children }: { children: React.ReactNode }) {
  return children
}
