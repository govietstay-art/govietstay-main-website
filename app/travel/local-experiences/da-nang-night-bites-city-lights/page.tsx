import {nightMetadata, structuredData} from '../../../../components/NightBitesCityLightsPage';
import BLeNightBites from '../../../../components/b/pages/BLeNightBites/BLeNightBites';
// This public landing is now approved for discovery; keep pricing and availability
// explicitly subject to a final written quotation in the page content.
export const metadata={...nightMetadata('en'),robots:{index:true,follow:true}};
// Design B. The B page carries the guide-language note; structured data is unchanged.
export default function Page(){return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData('en')).replace(/</g,'\\u003c')}} /><BLeNightBites/></>;}
