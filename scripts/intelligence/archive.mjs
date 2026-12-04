// Portable encrypted local archive. No network, browser storage, or server credentials.
const encoder=new TextEncoder(),decoder=new TextDecoder("utf-8",{fatal:true});
const iterations=600000;
const aad=encoder.encode("GoVietStay Intelligence archive v1");
const hex=bytes=>Array.from(bytes,b=>b.toString(16).padStart(2,"0")).join("");
const unhex=(s,length)=>{if(typeof s!=="string"||s.length!==length*2||!/^[0-9a-f]+$/.test(s))throw Error("Invalid archive encoding");return Uint8Array.from(s.match(/../g),v=>parseInt(v,16));};
async function derive(passphrase,salt){
  if(typeof passphrase!=="string"||passphrase.length<16||passphrase.length>1024)throw Error("Passphrase must have 16–1024 characters");
  const material=await crypto.subtle.importKey("raw",encoder.encode(passphrase),"PBKDF2",false,["deriveKey"]);
  return crypto.subtle.deriveKey({name:"PBKDF2",salt,iterations,hash:"SHA-256"},material,{name:"AES-GCM",length:256},false,["encrypt","decrypt"]);
}
export async function encryptArchive(input,passphrase){
  const clear=encoder.encode(JSON.stringify(input));
  if(clear.length>2_000_000)throw Error("Archive exceeds 2 MB");
  const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
  const key=await derive(passphrase,salt);
  const cipher=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv,additionalData:aad},key,clear));
  return {format:"gvs-intelligence-encrypted-v1",salt:hex(salt),iv:hex(iv),ciphertext:hex(cipher)};
}
export async function decryptArchive(archive,passphrase){
  if(!archive||archive.format!=="gvs-intelligence-encrypted-v1"||typeof archive.ciphertext!=="string"||archive.ciphertext.length<32||archive.ciphertext.length>4_000_032||archive.ciphertext.length%2)throw Error("Invalid archive");
  const salt=unhex(archive.salt,16),iv=unhex(archive.iv,12),cipher=unhex(archive.ciphertext,archive.ciphertext.length/2);
  const key=await derive(passphrase,salt);
  let clear;
  try{clear=await crypto.subtle.decrypt({name:"AES-GCM",iv,additionalData:aad},key,cipher);}catch{throw Error("Wrong passphrase or modified archive");}
  return JSON.parse(decoder.decode(clear));
}
