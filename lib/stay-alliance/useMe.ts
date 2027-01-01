"use client";
// Who "me" is in the partner portal: the signed-in account, or, before sign-in,
// this device's own drafts (so an owner can start typing at once).
import { useSyncExternalStore } from "react";
import { deviceTenant } from "./auth";
import { currentSessionRaw, deviceId, onAuthChange, parseSession } from "./authClient";
import type { Actor } from "./types";

export interface Me { actor: Actor; email: string | null; signedIn: boolean; device: string }

const snap = () => `${currentSessionRaw() ?? ""}|${deviceId()}`;
let lastKey = ""; let lastMe: Me | null = null;

function toMe(key: string): Me {
  if (key === lastKey && lastMe) return lastMe;
  const i = key.lastIndexOf("|");
  const raw = key.slice(0, i) || null; const device = key.slice(i + 1);
  const ses = parseSession(raw);
  lastKey = key;
  lastMe = ses
    ? { actor: { kind: "partner", tenantId: ses.tenantId, userId: ses.userId }, email: ses.email, signedIn: true, device }
    : { actor: { kind: "partner", tenantId: deviceTenant(device), userId: "device-" + device }, email: null, signedIn: false, device };
  return lastMe;
}

export function useMe(): Me | null {
  const key = useSyncExternalStore(onAuthChange, snap, () => "");
  return key ? toMe(key) : null;
}
