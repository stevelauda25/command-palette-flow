import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { SECTION_LABELS } from "../../data/commandItems";
import type { CommandItem, CommandSection, PalettePhase } from "../../types";
import { CommandListItem } from "./CommandListItem";

interface CommandListProps {
  items: CommandItem[];
  phase: PalettePhase;
  activeIndex: number;
  hoverIndex: number | null;
  isFallback: boolean;
  query: string;
  onHoverItem: (index: number) => void;
  onLeaveHover: () => void;
  onSelectItem: (item: CommandItem) => void;
}

interface HighlightState {
  top: number;
  height: number;
  visible: boolean;
  // When true, transform/height transitions are disabled so the highlight
  // jumps instead of sliding (used on first appearance and cross-section hops).
  instant: boolean;
}

const SECTION_ORDER: CommandSection[] = ["recently-opened", "jump-to"];
const CROSS_FADE_MS = 120;

export function CommandList({
  items,
  phase,
  activeIndex,
  hoverIndex,
  isFallback,
  query,
  onHoverItem,
  onLeaveHover,
  onSelectItem,
}: CommandListProps) {
  const itemRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const [highlight, setHighlight] = useState<HighlightState>({
    top: 0,
    height: 0,
    visible: false,
    instant: true,
  });
  const highlightIndex = hoverIndex ?? activeIndex;

  const sectionRef = useRef<CommandSection | null>(null);
  const visibleRef = useRef(false);
  const pendingJumpRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelPendingJump = () => {
    if (pendingJumpRef.current) {
      clearTimeout(pendingJumpRef.current);
      pendingJumpRef.current = null;
    }
  };

  // Place the highlight on an element without sliding, then restore the
  // sliding transition on the next painted frame.
  const jumpToElement = (el: HTMLButtonElement) => {
    visibleRef.current = true;
    setHighlight({
      top: el.offsetTop,
      height: el.offsetHeight,
      visible: true,
      instant: true,
    });
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setHighlight((prev) => (prev.instant ? { ...prev, instant: false } : prev));
      });
    });
  };

  const updateHighlight = () => {
    cancelPendingJump();
    const targetIndex = hoverIndex ?? activeIndex;
    const el = itemRefs.current[targetIndex];
    const targetSection = targetIndex >= 0 ? (items[targetIndex]?.section ?? null) : null;

    if (phase !== "hover" || !el || !targetSection) {
      sectionRef.current = null;
      visibleRef.current = false;
      setHighlight((prev) => ({ ...prev, visible: false }));
      return;
    }

    const previousSection = sectionRef.current;
    sectionRef.current = targetSection;

    if (previousSection && previousSection !== targetSection) {
      // Cross-section move: fade the highlight out behind the current row and
      // re-appear on the destination row, so it never travels across the
      // section label or the gap between sections.
      visibleRef.current = false;
      setHighlight((prev) => ({ ...prev, visible: false }));
      pendingJumpRef.current = setTimeout(() => {
        pendingJumpRef.current = null;
        jumpToElement(el);
      }, CROSS_FADE_MS);
      return;
    }

    if (visibleRef.current) {
      // Same section: glide directly between rows.
      setHighlight({
        top: el.offsetTop,
        height: el.offsetHeight,
        visible: true,
        instant: false,
      });
    } else {
      // First appearance: appear on the hovered row instead of sliding in
      // from a stale position.
      jumpToElement(el);
    }
  };

  useLayoutEffect(() => {
    updateHighlight();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [highlightIndex, phase, items.length]);

  useEffect(() => {
    const onResize = () => updateHighlight();
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      cancelPendingJump();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Both sections always render. In the fallback state only the
  // "Recently opened" eyebrow reflects the typed query.
  const groups = SECTION_ORDER.map((section) => ({
    key: section as string,
    label:
      section === "recently-opened" && isFallback
        ? `Use “${query.trim()}” with...`
        : SECTION_LABELS[section],
    items: items.filter((item) => item.section === section),
  })).filter((group) => group.items.length > 0);

  return (
    <div
      className="relative w-full flex-1 overflow-y-auto pb-[12px] pt-[16px]"
      onMouseLeave={onLeaveHover}
    >
      <div
        className="pointer-events-none absolute left-4 right-4 top-0 z-0 rounded-[8px] bg-[#F3F3F3]"
        style={{
          height: highlight.height,
          transform: `translate3d(0, ${highlight.top}px, 0)`,
          opacity: highlight.visible ? 1 : 0,
          transition: highlight.instant
            ? "opacity 180ms ease-out"
            : `transform 240ms cubic-bezier(0.22, 1, 0.36, 1), height 240ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease-out`,
          willChange: "transform, height",
        }}
      />
      <div className="flex flex-col gap-[16px]">
        {groups.map((group) => (
          <section key={group.key} className="flex flex-col gap-[8px]">
            <h3 className="truncate px-[16px] text-[16px] font-normal leading-[19px] text-[#8E8E93]">
              {group.label}
            </h3>
            <ul className="px-[16px]">
              {group.items.map((item) => {
                const globalIndex = items.findIndex((entry) => entry.id === item.id);
                return (
                  <li key={item.id}>
                    <CommandListItem
                      ref={(el) => {
                        itemRefs.current[globalIndex] = el;
                      }}
                      item={item}
                      onHover={() => onHoverItem(globalIndex)}
                      onSelect={() => onSelectItem(item)}
                    />
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
