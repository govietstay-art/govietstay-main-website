import { ruShare } from "@/lib/seo/ruShare";
import type {Metadata} from 'next';
import {stayMetadata} from '../../../components/seo/NewStayLanding';
import {upgradedStayMetadata} from '../../../components/seo/StayPageUpgrade';
import RuStayPage from '../../../components/ru/RuStayPage';
export const metadata:Metadata=ruShare("/ru/medovyy-mesyats-vo-vetname", upgradedStayMetadata(stayMetadata('ru','honeymoon'),'ru','honeymoon'));
export default function Page(){return <RuStayPage topic="honeymoon"/>;}
