import type {Metadata} from 'next';
import ItalySupportFrame from '../_seo/ItalySupportFrame';
import NewStayLanding,{stayMetadata} from '../../../components/seo/NewStayLanding';
import StayPageUpgrade,{upgradedStayMetadata} from '../../../components/seo/StayPageUpgrade';
export const metadata:Metadata=upgradedStayMetadata(stayMetadata('it','villas'),'it','villas');
export default function Page(){return <ItalySupportFrame topic="ville con piscina a Phu Quoc"><StayPageUpgrade lang="it" topic="villas"><NewStayLanding lang="it" topic="villas"/></StayPageUpgrade></ItalySupportFrame>;}
