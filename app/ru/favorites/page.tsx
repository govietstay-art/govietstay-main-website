import type { Metadata } from "next";
import RuFavoritesList from "../../../components/ru/RuFavoritesList";
import { RuBar, RuFooter, RuHeader, ruStyles } from "../../../components/ru/RuShell";

// User-specific, device-local page: not for the index.
export const metadata: Metadata = {
  title: "Избранное — GoVietStay",
  description: "Ваш личный список экскурсий, мест и статей. Хранится на вашем устройстве.",
  robots: { index: false, follow: true },
  alternates: { canonical: "https://www.govietstay.com/ru/favorites" },
};

export default function Page() {
  return (
    <div className={ruStyles.page} lang="ru">
      <RuHeader source="favorites" />
      <section className={ruStyles.section}>
        <div className={ruStyles.wrap}>
          <div className={ruStyles.head}>
            <p className={ruStyles.eyebrow}>Мои поездки</p>
            <h1>Избранное</h1>
            <p className={ruStyles.lead}>Сохраняйте экскурсии, места и статьи, чтобы вернуться к ним и обсудить с нами. Без регистрации.</p>
          </div>
          <RuFavoritesList />
        </div>
      </section>
      <RuFooter />
      <RuBar source="favorites" />
    </div>
  );
}
