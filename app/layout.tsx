import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");
  const protocol = requestHeaders.get("x-forwarded-proto") ?? "https";
  const origin = host ? `${protocol}://${host}` : "http://localhost:3000";
  const image = `${origin}/og.png`;

  return {
    metadataBase: new URL(origin),
    title: "SYNTRA — цифровые AI-сотрудники для бизнеса",
    description:
      "Проектируем и внедряем AI-сотрудников для продаж, поддержки, рекрутинга и бизнес-операций. Первый прототип за 7–14 дней.",
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
    },
    keywords: [
      "AI-сотрудник",
      "автоматизация бизнеса",
      "AI-менеджер по продажам",
      "AI-поддержка",
      "AI-рекрутер",
    ],
    alternates: { canonical: "/" },
    robots: { index: true, follow: true },
    verification: {
      google: "FkluvgnciQfRjKozkcWTjB1Qq5VvlsXmvXNstOTWEyg",
    },
    openGraph: {
      title: "SYNTRA — цифровые AI-сотрудники",
      description:
        "Сотрудник, который не ждёт. AI-команда для растущего бизнеса.",
      type: "website",
      locale: "ru_RU",
      images: [{ url: image, width: 1728, height: 909, alt: "SYNTRA AI Workforce" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "SYNTRA — цифровые AI-сотрудники",
      description:
        "Сотрудник, который не ждёт. AI-команда для растущего бизнеса.",
      images: [image],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
