import test from "node:test";
import assert from "node:assert/strict";
import {encryptArchive,decryptArchive} from "./archive.mjs";
const secret="test-only-long-password";
test("authenticated encryption roundtrip and random salt/iv",async()=>{const original={version:"1.0",ai:null,aeo:{reviews:[]}};const a=await encryptArchive(original,secret);const b=await encryptArchive(original,secret);assert.notEqual(a.salt,b.salt);assert.notEqual(a.iv,b.iv);assert.deepEqual(await decryptArchive(a,secret),original);});
test("reject wrong passphrase and modified ciphertext",async()=>{const a=await encryptArchive({version:"1.0"},secret);await assert.rejects(decryptArchive(a,"wrong-test-password"));const changed={...a,ciphertext:(a.ciphertext[0]==="a"?"b":"a")+a.ciphertext.slice(1)};await assert.rejects(decryptArchive(changed,secret));});
test("reject short passphrase and malformed archive",async()=>{await assert.rejects(encryptArchive({},"short"));await assert.rejects(decryptArchive({format:"invalid"},secret));});
