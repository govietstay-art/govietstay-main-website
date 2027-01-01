"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import { getBackend, stagingClient, type Backend } from "./staging";
import { remoteActor } from "./remote";
import type { Me } from "./useMe";

const sub = (fn: () => void) => { window.addEventListener("storage", fn); return () => window.removeEventListener("storage", fn); };
export function useBackend(): Backend | null {
  const v = useSyncExternalStore(sub, () => getBackend(), () => "");
  return v === "" ? null : (v as Backend);
}

/** Signed-in person on the test database, as the portal's "me". */
export function useStagingMe(enabled: boolean): { me: Me | null; error: string; ready: boolean } {
  const [state, setState] = useState<{ me: Me | null; error: string; ready: boolean }>({ me: null, error: "", ready: false });
  useEffect(() => {
    if (!enabled) return;
    const sb = stagingClient();
    let alive = true;
    const refresh = () => {
      sb.auth.getSession().then(async ({ data }) => {
        const email = data.session?.user.email ?? null;
        if (!data.session) { if (alive) setState({ me: { actor: { kind: "anon" }, email: null, signedIn: false, device: "" }, error: "", ready: true }); return; }
        const actor = await remoteActor();
        if (alive) setState({ me: { actor: actor ?? { kind: "anon" }, email, signedIn: true, device: "" }, error: "", ready: true });
      }).catch(e => { if (alive) setState({ me: null, error: e instanceof Error ? e.message : String(e), ready: true }); });
    };
    refresh();
    const { data } = sb.auth.onAuthStateChange(() => refresh());
    return () => { alive = false; data.subscription.unsubscribe(); };
  }, [enabled]);
  return state;
}
