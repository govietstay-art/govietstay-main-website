import type { Metadata } from "next";
import PlannerClient from "./PlannerClient";

// Preview-only foundation (Phase F): not indexed, not linked from the site,
// no quoting. Remove `robots` only after owner approval and verified C/D data.
export const metadata: Metadata = {
  title: "Планировщик поездки во Вьетнам | GoVietStay",
  description: "Расскажите о поездке — команда GoVietStay подготовит программу и подтвердит цены и наличие.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PlannerClient />;
}
