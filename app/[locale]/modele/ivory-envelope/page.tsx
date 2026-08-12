import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IvoryEnvelopeInvitation } from "../../../invitations/ivory-envelope/IvoryEnvelopeInvitation";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const english = locale === "en";
  return {
    title: english ? "Ivory Envelope — GrandioInvite demo" : "Ivory Envelope — invitație demo GrandioInvite",
    description: english
      ? "An interactive ivory-and-gold wedding and christening invitation with a digital envelope and RSVP."
      : "O invitație interactivă crem și aurie pentru nuntă și botez, cu plic digital și formular de confirmare.",
    openGraph: { images: [{ url: "/invitations/ivory-envelope/envelope-flap.png", width: 2399, height: 1586 }] },
  };
}

export default async function IvoryEnvelopePage({ params }: PageProps) {
  const { locale } = await params;
  if (locale !== "ro" && locale !== "en") notFound();
  return <IvoryEnvelopeInvitation initialLocale={locale === "en" ? "en" : "ro"} />;
}
