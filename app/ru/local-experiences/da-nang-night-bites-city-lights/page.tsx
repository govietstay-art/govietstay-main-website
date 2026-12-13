import { ruShare } from "@/lib/seo/ruShare";
import {nightMetadata} from '../../../../components/NightBitesCityLightsPage';
import {RuNightBitesPage} from '../../../../components/ru/RuLocalExperience';
// Standard guide speaks English; Russian is available only upon confirmed request (shown on the page).
export const metadata=ruShare("/ru/local-experiences/da-nang-night-bites-city-lights", {...nightMetadata('ru'),robots:{index:true,follow:true}});
export default function Page(){return <RuNightBitesPage/>;}
