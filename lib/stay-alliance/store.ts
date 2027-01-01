"use client";
// One entry point for the portal screens: browser-only store or the test database.
import * as local from "./repo";
import * as remote from "./remote";
import { getBackend } from "./staging";
import type { Actor, Submission } from "./types";

export interface Store {
  listFor(a: Actor): Promise<Submission[]>;
  save(a: Actor, s: Submission): Promise<Submission>;
  create(a: Actor, s: Submission): Promise<Submission>;
}
const localStore: Store = { listFor: local.listFor, save: local.save, create: async (a, s) => { await local.save(a, s); return s; } };
const remoteStore: Store = { listFor: remote.listFor, save: remote.save, create: remote.create };
/** Test database only once signed in there; drafts before sign-in stay on the device. */
export const store = (signedInOnStaging = false): Store => (getBackend() === "staging" && signedInOnStaging ? remoteStore : localStore);
