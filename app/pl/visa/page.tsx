import {Entry} from "../HeadPL";
import m from "../Market.module.css";
import V, {localizedVisaMetadata as M} from "../../visa/LocalizedVisa";
export const metadata=M("pl");
export default function Page(){return <div className={m.visa}><Entry/><V lang="pl"/></div>;}
