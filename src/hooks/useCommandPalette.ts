import { useCallback, useEffect, useRef, useState } from "react";
import { COMMAND_ITEMS } from "../data/commandItems";
import type { PalettePhase } from "../types";

type SelectionSource = "default" | "keyboard";

interface UseCommandPaletteResult {
  isOpen: boolean;
  isClosing: boolean;
  phase: PalettePhase;
  query: string;
  activeIndex: number;
  hoverIndex: number | null;
  triggerRect: DOMRect | null;
  isFallback: boolean;
  open: (rect?: DOMRect) => void;
  close: () => void;
  setQuery: (value: string) => void;
  setActiveIndex: (index: number) => void;
  enterHover: (index: number) => void;
  leaveHover: () => void;
  moveActive: (direction: 1 | -1) => void;
  filteredItems: typeof COMMAND_ITEMS;
}

const CLOSE_DURATION_MS = 450;

export function useCommandPalette(): UseCommandPaletteResult {
  const [phase, setPhase] = useState<PalettePhase>("closed");
  const [isClosing, setIsClosing] = useState(false);
  const [query, setQueryState] = useState("");
  const [activeIndex, setActiveIndexState] = useState(0);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [triggerRect, setTriggerRect] = useState<DOMRect | null>(null);
  const selectionSourceRef = useRef<SelectionSource>("default");
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoverEnabledRef = useRef(false);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const trimmedQuery = query.trim().toLowerCase();
  const matchingItems = COMMAND_ITEMS.filter((item) =>
    item.label.toLowerCase().includes(trimmedQuery)
  );
  // Fallback: the query matches nothing — keep the full list as available
  // actions instead of showing an empty state.
  const isFallback = trimmedQuery.length > 0 && matchingItems.length === 0;
  const filteredItems = isFallback ? COMMAND_ITEMS : matchingItems;
  const filteredRef = useRef(filteredItems);
  filteredRef.current = filteredItems;

  const clearCloseTimeout = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const resetState = useCallback(() => {
    setQueryState("");
    setActiveIndexState(0);
    setHoverIndex(null);
    selectionSourceRef.current = "default";
  }, []);

  const open = useCallback(
    (rect?: DOMRect) => {
      clearCloseTimeout();
      setIsClosing(false);
      setPhase("open");
      if (rect) setTriggerRect(rect);
      resetState();
      // Ignore mouse hover for the first second after opening so the panel
      // expanding underneath a stationary cursor can't select an item.
      hoverEnabledRef.current = false;
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = setTimeout(() => {
        hoverEnabledRef.current = true;
      }, 1000);
    },
    [resetState]
  );

  const close = useCallback(() => {
    if (phase === "closed" || isClosing) return;
    setIsClosing(true);
    closeTimeoutRef.current = setTimeout(() => {
      setPhase("closed");
      setIsClosing(false);
      resetState();
    }, CLOSE_DURATION_MS);
  }, [phase, isClosing, resetState]);

  const setActiveIndex = useCallback((index: number) => {
    setActiveIndexState(index);
    setHoverIndex(null);
    selectionSourceRef.current = "default";
    setPhase("open");
  }, []);

  const setQuery = useCallback((value: string) => {
    setQueryState(value);
    setActiveIndexState(0);
    setHoverIndex(null);
    selectionSourceRef.current = "default";
    setPhase((prev) => (prev === "closed" ? prev : "open"));
  }, []);

  const enterHover = useCallback((index: number) => {
    if (!hoverEnabledRef.current) return;
    setHoverIndex(index);
    setPhase("hover");
  }, []);

  const leaveHover = useCallback(() => {
    setHoverIndex(null);
    setPhase(selectionSourceRef.current === "keyboard" ? "hover" : "open");
  }, []);

  const moveActive = useCallback(
    (direction: 1 | -1) => {
      const items = filteredRef.current;
      if (items.length === 0) return;
      const deliberate = phase === "hover" || hoverIndex !== null;
      const base = deliberate
        ? hoverIndex ?? activeIndex
        : direction === 1
          ? -1
          : 0;
      let next = base + direction;
      if (next < 0) next = items.length - 1;
      if (next >= items.length) next = 0;
      setActiveIndexState(next);
      setHoverIndex(null);
      selectionSourceRef.current = "keyboard";
      setPhase("hover");
    },
    [phase, hoverIndex, activeIndex]
  );

  useEffect(() => {
    if (activeIndex >= filteredItems.length) {
      setActiveIndexState(Math.max(0, filteredItems.length - 1));
    }
  }, [activeIndex, filteredItems.length]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const modKey = event.metaKey || event.ctrlKey;

      if (modKey && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (phase === "closed" || isClosing) {
          open();
        } else {
          close();
        }
        return;
      }

      if (phase === "closed") return;

      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }

      if (event.key === "ArrowDown") {
        event.preventDefault();
        moveActive(1);
        return;
      }

      if (event.key === "ArrowUp") {
        event.preventDefault();
        moveActive(-1);
        return;
      }

      if (event.key === "Enter") {
        if (phase === "hover" || hoverIndex !== null) {
          event.preventDefault();
          const items = filteredRef.current;
          const index = hoverIndex ?? activeIndex;
          if (items[index]) {
            setActiveIndex(index);
          }
        }
        return;
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [close, isClosing, moveActive, open, phase, hoverIndex, activeIndex, setActiveIndex]);

  useEffect(() => {
    return () => {
      clearCloseTimeout();
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    };
  }, []);

  return {
    isOpen: phase !== "closed" || isClosing,
    isClosing,
    phase,
    query,
    activeIndex,
    hoverIndex,
    triggerRect,
    isFallback,
    open,
    close,
    setQuery,
    setActiveIndex,
    enterHover,
    leaveHover,
    moveActive,
    filteredItems,
  };
}
