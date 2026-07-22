import { forwardRef } from "react";
import type { CommandItem } from "../../types";
import { CommandIcon } from "../icons/CommandIcon";

interface CommandListItemProps {
  item: CommandItem;
  onHover: () => void;
  onSelect: () => void;
}

export const CommandListItem = forwardRef<HTMLButtonElement, CommandListItemProps>(
  function CommandListItem({ item, onHover, onSelect }, ref) {
    const iconSize = item.section === "jump-to" ? "h-[18px] w-[18px]" : "h-4 w-4";

    return (
      <button
        ref={ref}
        type="button"
        onMouseEnter={onHover}
        onClick={onSelect}
        className="relative z-10 flex h-[48px] w-full items-center gap-[4px] rounded-[8px] text-left"
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center text-black">
          <CommandIcon id={item.icon} className={iconSize} />
        </span>
        <span className="min-w-0 flex-1 truncate text-[16px] font-normal leading-[19px] text-black">
          {item.label}
        </span>
        {item.meta ? (
          <span className="shrink-0 pr-[8px] text-[14px] font-normal leading-none text-[#8E8E93]">
            {item.meta}
          </span>
        ) : null}
      </button>
    );
  }
);
