import BBaNaHills from "../../../components/b/pages/BBaNaHills/BBaNaHills";
import BBaNaReviews from "../../../components/b/BBaNaReviews";
import EnTourRequestForm from "../../../components/EnTourRequestForm";
import "../../../components/b/BTourDialog.css";

// Design B. Metadata stays in ./layout.tsx. The previous page is kept as ./LegacyBaNaPage.tsx for comparison.
export default function Page() {
  return <BBaNaHills slots={{ book: <div id="booking"><EnTourRequestForm tourCode="DN-BANA" sourcePage="/tours/ba-na-hills" /></div>, reviews: <BBaNaReviews /> }} />;
}
