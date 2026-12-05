// Chronk (iPhone and iPad), listed on the App Store as "Timer, Clock, Alarm: Chronk".
// The app and its paywall link to these paths, so keep them stable: /chronk/privacy and /chronk/terms.
// /chronk/support and /chronk/privacy are entered in App Store Connect as the support and privacy
// policy URLs. /chronk/invite is the page invite links open; the app's universal link for it is
// declared in public/.well-known/apple-app-site-association. There is no /chronk landing page yet.

export const C_NAME = "Chronk"
export const C_FULL_NAME = "Timer, Clock, Alarm: Chronk"

// Prices as set up in RevenueCat. Change these, the terms and the app together.
export const C_PLUS_PRICE = "$6.99 per month"
export const C_PLUS_TOKENS = 350
export const C_STARTER_TOKENS = 200
// What each person gets when an invite is accepted (functions/invites.js in the Chronk repo).
export const C_INVITE_TOKENS = 50

// Empty until there is a real listing (or a TestFlight public link during the beta). The invite
// page shows a download button only when this is set.
export const C_APP_STORE_URL = ""

export const C_PAGES = [
  { href: "/chronk/support", label: "Support" },
  { href: "/chronk/privacy", label: "Privacy Policy" },
  { href: "/chronk/terms", label: "Terms of Use" },
]
