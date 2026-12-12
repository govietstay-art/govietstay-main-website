import { permanentRedirect } from "next/navigation";

// /ru/tours/danang never existed as a page; the Russian Da Nang hub is /ru/danang.
export default function Page() {
  permanentRedirect("/ru/danang");
}
