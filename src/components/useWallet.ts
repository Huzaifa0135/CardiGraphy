"use client";

import { useCallback, useEffect, useState } from "react";
import {
  WALLET_KEY,
  createWallet,
  parseWallet,
  type Wallet,
} from "@/lib/day5.mjs";

/**
 * On-device demo token wallet (Day 5). Balance + ledger live in this
 * browser only until the accounts/payments phase; UI must label it demo.
 */
export function useWallet() {
  const [wallet, setWalletState] = useState<Wallet>(() => createWallet());
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      setWalletState(parseWallet(window.localStorage.getItem(WALLET_KEY)));
    } catch {
      /* fresh wallet is fine */
    }
    setLoaded(true);
  }, []);

  const setWallet = useCallback((next: Wallet) => {
    setWalletState(next);
    try {
      window.localStorage.setItem(WALLET_KEY, JSON.stringify(next));
    } catch {
      /* storage full: balance still works for this visit */
    }
  }, []);

  return { wallet, setWallet, loaded };
}
