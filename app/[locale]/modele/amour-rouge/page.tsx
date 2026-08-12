import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AmourRougeInvitation } from "../../../invitations/amour-rouge/AmourRougeInvitation";
import type { AmourLocale } from "../../../invitations/amour-rouge/config";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const english = locale === "en";
  return {
    title: english ? "Amour Rouge — GrandioInvite demo" : "Amour Rouge — invitație demo GrandioInvite",
    description: english ? "Cristina and Mihai-Daniel's editorial wedding invitation." : "Invitația editorială de nuntă a Cristinei și a lui Mihai-Daniel.",
    openGraph: { images: [{ url: "/invitations/amour-rouge/hero-venue.png", width: 1600, height: 892 }] },
  };
}

export default async function AmourRougePage({ params }: PageProps) {
  const { locale } = await params;
  if (locale !== "ro" && locale !== "en") notFound();
  return <AmourRougeInvitation initialLocale={locale as AmourLocale} />;
}
