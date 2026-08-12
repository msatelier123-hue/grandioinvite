import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GrandioInvite } from "../GrandioInvite";

type LocalePageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: LocalePageProps): Promise<Metadata> {
  const { locale } = await params;

  if (locale === "en") {
    return {
      title: "GrandioInvite — Digital invitations, beautifully personal",
      description:
        "Elegant digital invitations, RSVP tracking and custom design for weddings and unforgettable events.",
    };
  }

  return {
    title: "GrandioInvite — Invitații digitale, create pentru voi",
    description:
      "Invitații digitale elegante, RSVP în timp real și design personalizat pentru nunți și evenimente memorabile.",
  };
}

export default async function LocalePage({ params }: LocalePageProps) {
  const { locale } = await params;

  if (locale !== "ro" && locale !== "en") {
    notFound();
  }

  return <GrandioInvite initialLocale={locale} />;
}
