import { Header, Strip } from "../_seo/Guide";
import styles from "../_seo/ChinaPage.module.css";
import Cruise2027, {
  cruiseMetadata,
} from "../../../components/Cruise2027Chinese";
export const metadata = cruiseMetadata("cn");
export default function Page() {
  return (
    <div className={styles.page}>
      <Header contact="#contact" />
      <div className={styles.cruise}>
        <Cruise2027
          market="cn"
          gallery={<Strip slug="cruise-port-shore-excursions" />}
        />
      </div>
    </div>
  );
}
