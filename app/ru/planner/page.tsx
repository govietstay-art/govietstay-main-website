import type { Metadata } from "next";
import PlannerClient from "./PlannerClient";

// Preview-only foundation (Phase F): not indexed, linked only in preview,
// no quoting. Remove `robots` only after owner approval and verified C/D data.
export const metadata: Metadata = {
  title: "Планировщик поездки во Вьетнам | GoVietStay",
  description:
    "Расскажите о поездке — команда GoVietStay подготовит программу и подтвердит цены и наличие.",
  robots: { index: false, follow: false },
};

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { tours, part, hours } = await searchParams;
  const value = (x: unknown) =>
    typeof x === "string" && x.length <= 100 ? x : "";
  return (
    <PlannerClient
      key={JSON.stringify([value(tours), value(part), value(hours)])}
      tours={value(tours)}
      part={value(part)}
      hours={value(hours)}
    />
  );
}
