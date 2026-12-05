import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy - Chronk",
  description: "How Chronk handles your information: timers, alarms and faces stay on your device; signing in, purchases and Studio are explained here.",
}

export default function ChronkPrivacyLayout({ children }: { children: React.ReactNode }) {
  return children
}
