import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms of Use - Chronk",
  description: "The terms for using Chronk, including tokens, Chronk Plus and faces made in Studio.",
}

export default function ChronkTermsLayout({ children }: { children: React.ReactNode }) {
  return children
}
