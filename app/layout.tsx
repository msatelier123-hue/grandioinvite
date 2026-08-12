import type { Metadata } from "next";
import { headers } from "next/headers";
import { IntroLoader } from "./IntroLoader";
import { MusicToggle } from "./MusicToggle";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "grandioinvite.ro";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const baseUrl = new URL(`${protocol}://${host}`);
  const title = "GrandioInvite — Invitații digitale, create pentru voi";
  const description =
    "Invitații digitale elegante, RSVP în timp real și design personalizat pentru nunți și evenimente memorabile.";

  return {
    metadataBase: baseUrl,
    applicationName: "GrandioInvite",
    title,
    description,
    keywords: ["invitații digitale", "invitații online", "invitații nuntă", "RSVP", "GrandioInvite"],
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
      apple: "/favicon.svg",
    },
    alternates: {
      languages: {
        "ro-RO": "/ro",
        "en-US": "/en",
      },
    },
    openGraph: {
      type: "website",
      url: baseUrl,
      siteName: "GrandioInvite",
      locale: "ro_RO",
      title,
      description,
      images: [{ url: new URL("/og.png", baseUrl).toString(), width: 1200, height: 630, alt: "GrandioInvite" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [new URL("/og.png", baseUrl).toString()],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Set by middleware.ts before rendering starts, so the very first
  // server-rendered response already carries the correct language —
  // no flash of the wrong lang attribute on the /en routes.
  const requestHeaders = await headers();
  const locale = requestHeaders.get("x-grandio-locale") === "en" ? "en" : "ro";

  return (
    <html lang={locale}>
      <body>
        <IntroLoader />
        {children}
        <MusicToggle />
      </body>
    </html>
  );
}
