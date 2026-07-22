import { FIGMA } from "../../tokens/figma";
import { SearchIcon } from "../ui/KeyCap";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div
      className="flex h-[60px] w-full shrink-0 items-center gap-[4px] py-[16px] pl-[8px] pr-[20px]"
      style={{ borderBottom: `0.5px solid ${FIGMA.colors.divider}` }}
    >
      <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center">
        <SearchIcon className="h-4 w-4 text-black" />
      </span>
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search"
        className="w-full bg-transparent text-[16px] font-normal leading-5 text-black placeholder:text-[#727272] focus:outline-none"
        style={{ caretColor: FIGMA.colors.ink }}
        autoFocus
      />
    </div>
  );
}
