import type { CommandIconId } from "../../types";

interface IconProps {
  className?: string;
}

export function CommandIcon({ id, className = "h-4 w-4" }: IconProps & { id: CommandIconId }) {
  switch (id) {
    case "pro":
      return <img alt="" className={className} src="/icons/gemini-mask.svg" />;
    default:
      return <img alt="" className={className} src={`/icons/${id}.svg`} />;
  }
}
