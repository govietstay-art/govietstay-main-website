import RootDocument, { rootMetadata } from "../../components/RootDocument";
import type { Metadata } from "next";
import RussianInternalLinks from "../../components/RussianInternalLinks";
import RuSavePage from "../../components/ru/RuSavePage";

export const metadata: Metadata = {
  ...rootMetadata,
  title: "Экскурсии во Вьетнаме с поддержкой на русском",
  description:
    "Туры в Дананге, Хойане, Хюэ и на Фукуоке с понятной программой, подтверждённой ценой и поддержкой GoVietStay на русском языке.",
  keywords: [
    "экскурсии во Вьетнаме на русском",
    "туры в Дананге",
    "экскурсии из Дананга",
    "Бана Хиллс",
    "остров Чам",
    "Хойан экскурсия",
    "Фукуок экскурсии",
    "Вьетнам для туристов из Казахстана",
  ],
  // Shared preview defaults for /ru pages. No title/description here, so each
  // page's own title and description are used when its link is shared.
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: "GoVietStay",
    images: [
      {
        url: "https://www.govietstay.com/og/govietstay-brand-card.jpg",
        width: 1200,
        height: 630,
        alt: "GoVietStay — туры во Вьетнаме на русском",
      },
    ],
  },
};

function RussianLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div lang="ru" data-locale="ru">
      {children}
      <RussianInternalLinks />
      <RuSavePage />
    </div>
  );
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument locale="ru"><RussianLayout>{children}</RussianLayout></RootDocument>;
}
