import { useSyncExternalStore } from 'react';

interface ReadonlyStore<T> {
  subscribe: (listener: () => void) => () => void;
  getState: () => T;
  getInitialState?: () => T;
}

export function useModeStore<T, S>(store: ReadonlyStore<T>, selector: (state: T) => S): S {
  return useSyncExternalStore(
    store.subscribe,
    () => selector(store.getState()),
    () => selector(store.getInitialState?.() ?? store.getState()),
  );
}
