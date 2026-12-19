import type {Metadata} from 'next';
import ItalySupportFrame from '../_seo/ItalySupportFrame';
import NewStayLanding,{stayMetadata} from '../../../components/seo/NewStayLanding';
import StayPageUpgrade,{upgradedStayMetadata} from '../../../components/seo/StayPageUpgrade';
export const metadata:Metadata=upgradedStayMetadata(stayMetadata('it','honeymoon'),'it','honeymoon');
export default function Page(){return <ItalySupportFrame topic="viaggio di nozze in Vietnam"><StayPageUpgrade lang="it" topic="honeymoon"><NewStayLanding lang="it" topic="honeymoon"/></StayPageUpgrade></ItalySupportFrame>;}
