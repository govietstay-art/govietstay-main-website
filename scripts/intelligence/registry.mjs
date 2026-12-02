import {readFileSync} from "node:fs";
import {buildRegistry} from "./registry-core.mjs";
export {buildRegistry,makeManualPlan} from "./registry-core.mjs";
const read=(name)=>JSON.parse(readFileSync(new URL(name,import.meta.url),"utf8"));
export const loadRegistry=()=>buildRegistry(read("./prompt-roots.v1.json"),read("./prompt-locales.v1.json"));
