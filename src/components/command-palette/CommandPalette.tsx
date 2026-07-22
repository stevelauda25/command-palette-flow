import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { FIGMA } from "../../tokens/figma";
import type { CommandItem, PalettePhase } from "../../types";
import { CommandFooter } from "./CommandFooter";
import { CommandList } from "./CommandList";
import { SearchBar } from "./SearchBar";

interface CommandPaletteProps {
  phase: PalettePhase;
  closing: boolean;
  query: string;
  activeIndex: number;
  hoverIndex: number | null;
  isFallback: boolean;
  items: CommandItem[];
  triggerRect: DOMRect | null;
  onQueryChange: (value: string) => void;
  onHoverItem: (index: number) => void;
  onLeaveHover: () => void;
  onSelectItem: (item: CommandItem) => void;
  onClose: () => void;
}

const OPEN_DURATION_MS = 600;
const FALLBACK_OPEN_DURATION_MS = 500;
const CLOSE_CONTENT_DELAY_MS = 60;
const CLOSE_CONTENT_DURATION_MS = 180;
const CLOSE_SHELL_DELAY_MS = 60;
const CLOSE_SHELL_DURATION_MS = 360;
const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
const PANEL_TOP = 70;

export function CommandPalette({
  phase,
  closing,
  query,
  activeIndex,
  hoverIndex,
  isFallback,
  items,
  triggerRect,
  onQueryChange,
  onHoverItem,
  onLeaveHover,
  onSelectItem,
}: CommandPaletteProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const openAnimsRef = useRef<Animation[]>([]);
  const hasAnimatedRef = useRef(false);
  const [entering, setEntering] = useState(true);

  const panelHeight = FIGMA.modal.height;

  useEffect(() => {
    const frame = requestAnimationFrame(() => setEntering(false));
    return () => cancelAnimationFrame(frame);
  }, []);

  useLayoutEffect(() => {
    if (hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    const wrapper = wrapperRef.current;
    const content = contentRef.current;
    if (!wrapper) return;

    if (!triggerRect) {
      openAnimsRef.current = [
        wrapper.animate(
          [
            { transform: "translateY(8px) scale(0.96)", opacity: 0 },
            { transform: "translateY(0px) scale(1, 1)", opacity: 1 },
          ],
          { duration: FALLBACK_OPEN_DURATION_MS, easing: EASE, fill: "both" }
        ),
      ];
      return;
    }

    const finalW = FIGMA.modal.width;
    const finalH = panelHeight;
    const finalX = (window.innerWidth - finalW) / 2;
    const finalY = PANEL_TOP;

    const dx = triggerRect.left + triggerRect.width / 2 - (finalX + finalW / 2);
    const dy = triggerRect.top + triggerRect.height / 2 - (finalY + finalH / 2);
    const sx = triggerRect.width / finalW;
    const sy = triggerRect.height / finalH;

    openAnimsRef.current = [
      wrapper.animate(
        [
          {
            transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`,
            opacity: 0,
            borderRadius: `${finalW / 2}px / ${finalH / 2}px`,
            offset: 0,
          },
          { opacity: 1, offset: 0.2 },
          {
            transform: "translate(0px, 0px) scale(1, 1)",
            opacity: 1,
            borderRadius: "13px / 13px",
            offset: 1,
          },
        ],
        { duration: OPEN_DURATION_MS, easing: EASE, fill: "both" }
      ),
    ];

    if (content) {
      openAnimsRef.current.push(
        content.animate(
          [
            { transform: `scale(${1 / sx}, ${1 / sy})` },
            { transform: "scale(1, 1)" },
          ],
          { duration: OPEN_DURATION_MS, easing: EASE, fill: "both" }
        )
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!closing) return;
    const wrapper = wrapperRef.current;
    const content = contentRef.current;
    if (!wrapper) return;

    openAnimsRef.current.forEach((anim) => anim.cancel());
    openAnimsRef.current = [];

    if (!triggerRect) {
      wrapper.animate(
        [
          { transform: "translateY(0px) scale(1, 1)", opacity: 1 },
          { transform: "translateY(8px) scale(0.96)", opacity: 0 },
        ],
        { duration: 300, easing: EASE, fill: "forwards" }
      );
      return;
    }

    // Measure the live panel rect so the reverse path is exact even when the
    // panel height changed while searching (e.g. the empty state).
    const rect = wrapper.getBoundingClientRect();
    const dx = triggerRect.left + triggerRect.width / 2 - (rect.left + rect.width / 2);
    const dy = triggerRect.top + triggerRect.height / 2 - (rect.top + rect.height / 2);
    const sx = triggerRect.width / rect.width;
    const sy = triggerRect.height / rect.height;

    if (content) {
      content.animate(
        [
          { transform: "scale(1, 1)", opacity: 1 },
          { transform: `scale(${1 / sx}, ${1 / sy})`, opacity: 0 },
        ],
        {
          duration: CLOSE_CONTENT_DURATION_MS,
          delay: CLOSE_CONTENT_DELAY_MS,
          easing: "ease-out",
          fill: "both",
        }
      );
    }

    wrapper.animate(
      [
        {
          transform: "translate(0px, 0px) scale(1, 1)",
          opacity: 1,
          borderRadius: "13px / 13px",
          offset: 0,
        },
        { opacity: 1, offset: 0.8 },
        {
          transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`,
          opacity: 0,
          borderRadius: `${rect.width / 2}px / ${rect.height / 2}px`,
          offset: 1,
        },
      ],
      {
        duration: CLOSE_SHELL_DURATION_MS,
        delay: CLOSE_SHELL_DELAY_MS,
        easing: EASE,
        fill: "both",
      }
    );
  }, [closing, triggerRect]);

  return (
    <div className="fixed left-1/2 top-[70px] z-10 flex -translate-x-1/2">
      <div
        ref={wrapperRef}
        className="cmd-panel-wrapper overflow-hidden rounded-[13px]"
        style={{
          width: FIGMA.modal.width,
          height: panelHeight,
          border: FIGMA.modal.border,
          boxShadow: FIGMA.modal.shadow,
          background: FIGMA.colors.surface,
          transformOrigin: "center center",
        }}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
      >
        <div
          ref={contentRef}
          className={`relative h-full w-full${entering ? " cmd-content--entering" : ""}`}
          style={{ transformOrigin: "center center" }}
        >
          <div className="flex h-full w-full flex-col">
            <div
              className="cmd-block flex w-full shrink-0 flex-col"
              style={{ "--d": "180ms" } as React.CSSProperties}
            >
              <SearchBar value={query} onChange={onQueryChange} />
            </div>
            <div
              className="cmd-block flex w-full flex-1"
              style={{ "--d": "240ms" } as React.CSSProperties}
            >
              <CommandList
                items={items}
                phase={phase}
                activeIndex={activeIndex}
                hoverIndex={hoverIndex}
                isFallback={isFallback}
                query={query}
                onHoverItem={onHoverItem}
                onLeaveHover={onLeaveHover}
                onSelectItem={onSelectItem}
              />
            </div>
            <div
              className="cmd-block w-full shrink-0"
              style={{ "--d": "300ms" } as React.CSSProperties}
            >
              <CommandFooter />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
