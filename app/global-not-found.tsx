import type { Metadata } from "next";
import NotFoundPage from "../components/NotFoundPage";
import RootDocument from "../components/RootDocument";

export const metadata: Metadata = {
  title: "404: This page could not be found.",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <RootDocument>
      <NotFoundPage />
    </RootDocument>
  );
}
