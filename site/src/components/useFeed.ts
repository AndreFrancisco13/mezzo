import { useCallback, useEffect, useReducer } from "react";

type Status = "idle" | "loading" | "ready" | "failed";

type State = {
  /** Última escolha pedida. */
  wanted: number;
  /** Imagem que está de facto visível. Só muda quando a pedida está descodificada. */
  shown: number;
  previous: number | null;
  status: Status[];
  /** Muda em cada nova tentativa para o pedido ser refeito. */
  attempts: number[];
};

type Action = { type: "want" | "loaded" | "failed"; index: number } | { type: "preload" };

const replace = <T,>(list: T[], index: number, value: T) =>
  list.map((item, i) => (i === index ? value : item));

const show = (state: State, index: number): State =>
  state.shown === index ? state : { ...state, shown: index, previous: state.shown };

function reducer(state: State, action: Action): State {
  if (action.type === "preload") {
    return { ...state, status: state.status.map((s) => (s === "idle" ? "loading" : s)) };
  }

  const { index } = action;
  switch (action.type) {
    case "want": {
      const next = { ...state, wanted: index };
      switch (state.status[index]) {
        case "ready":
          return show(next, index);
        case "loading":
          return next;
        case "failed":
          next.attempts = replace(state.attempts, index, state.attempts[index] + 1);
      }
      return { ...next, status: replace(state.status, index, "loading") };
    }
    case "loaded": {
      const next = { ...state, status: replace(state.status, index, "ready" as Status) };
      return state.wanted === index ? show(next, index) : next;
    }
    case "failed":
      return { ...state, status: replace(state.status, index, "failed" as Status) };
  }
}

export function useFeed(active: number, count: number) {
  const [state, dispatch] = useReducer(reducer, null, () => ({
    wanted: active,
    shown: active,
    previous: null,
    status: Array.from({ length: count }, (_, i): Status => (i === active ? "ready" : "idle")),
    attempts: Array(count).fill(0),
  }));

  const want = useCallback((index: number) => dispatch({ type: "want", index }), []);
  const loaded = useCallback((index: number) => dispatch({ type: "loaded", index }), []);
  const failed = useCallback((index: number) => dispatch({ type: "failed", index }), []);
  const preload = useCallback(() => dispatch({ type: "preload" }), []);

  useEffect(() => {
    if (active !== state.wanted) want(active);
  }, [active, state.wanted, want]);

  return { ...state, want, loaded, failed, preload };
}

export type Feed = ReturnType<typeof useFeed>;
