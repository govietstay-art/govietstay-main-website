import type {Metadata} from 'next';
import {stayMetadata} from '../../../../components/seo/NewStayLanding';
import {upgradedStayMetadata} from '../../../../components/seo/StayPageUpgrade';
import RuStayPage from '../../../../components/ru/RuStayPage';
export const metadata:Metadata=upgradedStayMetadata(stayMetadata('ru','villas'),'ru','villas');
export default function Page(){return <RuStayPage topic="villas"/>;}
