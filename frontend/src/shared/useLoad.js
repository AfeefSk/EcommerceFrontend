import { useEffect, useState } from "react";

// Loads data when `key` changes. Use: const { data, error, loading, reload } = useLoad(getCart, "cart")
export function useLoad(load, key) {
  const [state, setState] = useState({});
  const [tick, setTick] = useState(0);
  const run = `${key}#${tick}`;

  useEffect(() => {
    let current = true;
    load().then(
      (data) => current && setState({ key, run, data }),
      (error) => current && setState({ key, run, error }),
    );
    return () => {
      current = false;
    };
    // `load` is usually written inline, so only the key decides when to run again.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run]);

  const fresh = state.key === key;
  return {
    data: fresh ? state.data : undefined,
    error: fresh ? state.error : undefined,
    loading: state.run !== run,
    reload: () => setTick((n) => n + 1),
  };
}
