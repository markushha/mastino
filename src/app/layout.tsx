import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Мастино — Ветеринарная клиника 24/7 | Алматы",
  description:
    "Круглосуточная ветеринарная клиника Мастино в Алматы. Опытные специалисты, экстренная помощь, хирургия, терапия. Запишитесь через WhatsApp.",
  keywords: "ветклиника алматы, ветеринар 24 часа, ветеринарная клиника мастино",
  openGraph: {
    title: "Мастино — Ветеринарная клиника 24/7",
    description: "Круглосуточная ветеринарная помощь вашим питомцам в Алматы",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="scroll-smooth">
      <body className={`${inter.variable} antialiased`}>
        {children}
        {/* Pleep widget — commented out for now
        <Script
          src="https://unpkg.com/pleep-widget-loader@latest/dist/pleep-widget.js"
          strategy="lazyOnload"
          data-project-url="https://app.pleep.app/external-chat-widget/e5c93e80-a244-40fa-9de4-878ef6271713"
          data-trigger-type="corner"
          data-trigger-position="bottom-right"
          data-trigger-text="Есть вопрос? Мы на связи"
          data-suggestions="Где вы находитесь?;Вы работаете круглосуточно?"
          data-intro-messages="Готовы оперативно ответить на ваши вопросы и помочь!"
          data-logo-name="Мастино"
          data-logo-url="https://storage.yandexcloud.kz/longterm-files/1772133850891-logo-mastino.jpg"
        />
        */}
      </body>
    </html>
  );
}
