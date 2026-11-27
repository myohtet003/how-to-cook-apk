import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

type Timer = { stepId: string; endsAt: number };
type Session = { recipeId: string; stepIndex: number; timer?: Timer };
type Kitchen = { saved: string[]; checks: Record<string, string[]>; session: Session | null };
type KitchenContext = {
  ready: boolean;
  storageError: boolean;
  data: Kitchen;
  update: (change: (data: Kitchen) => Kitchen) => void;
};

const storageKey = 'how-to-cook:kitchen:v1';
const initial: Kitchen = { saved: [], checks: {}, session: null };
const Context = createContext<KitchenContext | null>(null);

export function KitchenProvider({ children }: { children: ReactNode }) {
  const dataRef = useRef(initial);
  const writes = useRef(Promise.resolve());
  const [data, setData] = useState(initial);
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(storageKey).then((raw) => {
      if (raw && active) {
        const saved = JSON.parse(raw) as Kitchen;
        dataRef.current = saved;
        setData(saved);
      }
    }).catch(() => {
      if (active) setStorageError(true);
    }).finally(() => {
      if (active) setReady(true);
    });
    return () => { active = false; };
  }, []);

  function update(change: (kitchen: Kitchen) => Kitchen) {
    if (!ready) return;
    const next = change(dataRef.current);
    dataRef.current = next;
    setData(next);
    writes.current = writes.current.then(async () => {
      try {
        await AsyncStorage.setItem(storageKey, JSON.stringify(next));
        setStorageError(false);
      } catch {
        setStorageError(true);
      }
    });
  }

  return <Context.Provider value={{ ready, storageError, data, update }}>{children}</Context.Provider>;
}

export function useKitchen() {
  const kitchen = useContext(Context);
  if (!kitchen) throw new Error('KitchenProvider is required');
  return kitchen;
}
