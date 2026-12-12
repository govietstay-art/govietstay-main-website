import {nightMetadata} from '../../../../components/NightBitesCityLightsPage';
import {RuNightBitesPage} from '../../../../components/ru/RuLocalExperience';
// Standard guide speaks English; Russian is available only upon confirmed request (shown on the page).
export const metadata={...nightMetadata('ru'),robots:{index:true,follow:true}};
export default function Page(){return <RuNightBitesPage/>;}
