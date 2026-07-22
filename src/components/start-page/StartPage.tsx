import { useEffect, useRef, useState } from "react";

interface StartPageProps {
  onOpenCommand: (rect: DOMRect) => void;
  hidden?: boolean;
}

// Brief tactile press before the button begins transforming into the panel.
const PRESS_DURATION_MS = 120;
const PRESS_SCALE = 0.96;

/**
 * Figma node 2608:1058 — "Open Command" trigger button.
 * 194×50 pill with exact Figma spacing, typography, gradient, shadow, and keycap.
 */
export function StartPage({ onOpenCommand, hidden = false }: StartPageProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [pressed, setPressed] = useState(false);
  const pressTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleClick = () => {
    if (pressTimeoutRef.current) return;
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPressed(true);
    pressTimeoutRef.current = setTimeout(() => {
      pressTimeoutRef.current = null;
      // Release the press while the button is still visible, then hand off to
      // the shared-element expansion so both read as one motion.
      setPressed(false);
      onOpenCommand(rect);
    }, PRESS_DURATION_MS);
  };

  useEffect(
    () => () => {
      if (pressTimeoutRef.current) clearTimeout(pressTimeoutRef.current);
    },
    []
  );

  return (
    <div className="flex h-full w-full items-center justify-center">
      <button
        ref={buttonRef}
        type="button"
        onClick={handleClick}
        aria-hidden={hidden}
        tabIndex={hidden ? -1 : undefined}
        style={{
          opacity: hidden ? 0 : 1,
          pointerEvents: hidden ? "none" : "auto",
          transform: pressed ? `scale(${PRESS_SCALE})` : "scale(1)",
          // Fade out instantly when the panel opens; only reappear near the
          // end of the close animation, once the shell has nearly merged back.
          // The press scale settles back with a soft ease so there is no size
          // jump when the panel returns to the button.
          transition: `${
            hidden ? "opacity 120ms ease-out" : "opacity 150ms ease-out 260ms"
          }, transform 160ms cubic-bezier(0.34, 1.3, 0.64, 1)`,
        }}
        className="flex h-[50px] min-w-[194px] items-center justify-center gap-[2px] rounded-[198px] border-[0.5px] border-black/20 bg-[linear-gradient(181.148deg,rgba(0,0,0,0)_47.196%,rgba(0,0,0,0.05)_96.394%),#FEFEFE] py-3 pl-5 pr-[14px] text-[16px] font-medium leading-none text-black shadow-[0_0.5px_0.5px_0_rgba(255,255,255,0.50)_inset,0_-0.5px_0.5px_0_rgba(0,0,0,0.20)_inset,0_0.5px_1px_-1px_rgba(0,0,0,0.20),0_1px_2px_-1px_rgba(0,0,0,0.15),0_2px_4px_-2px_rgba(0,0,0,0.10),0_4px_6px_-2px_rgba(0,0,0,0.05)]"
      >
        <span className="whitespace-nowrap">Open Command</span>
        <span className="flex h-[26px] w-[34px] shrink-0 items-center justify-center gap-[2px] rounded-[6px] px-[6px] py-[4px] text-[12px] font-medium leading-none text-[#8E8E93]">
          <span aria-hidden>⌘</span>
          <span>K</span>
        </span>
      </button>
    </div>
  );
}
