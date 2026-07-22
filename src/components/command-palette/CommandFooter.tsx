import { FIGMA } from "../../tokens/figma";
import { ArrowDownIcon, ArrowUpIcon, KeyCap } from "../ui/KeyCap";

export function CommandFooter() {
  return (
    <div
      className="flex h-[58px] w-full shrink-0 items-center justify-between p-[16px] text-[14px] font-normal leading-none text-[#8E8E93]"
      style={{ borderTop: `0.5px solid ${FIGMA.colors.divider}` }}
    >
      <span className="inline-flex items-center gap-[8px]">
        Use
        <KeyCap>
          <ArrowUpIcon className="h-4 w-4" />
        </KeyCap>
        <KeyCap>
          <ArrowDownIcon className="h-4 w-4" />
        </KeyCap>
        to navigate
      </span>
      <span className="inline-flex items-center gap-[8px]">
        <KeyCap className="px-[6px] text-[15px]">esc</KeyCap> close
      </span>
    </div>
  );
}
