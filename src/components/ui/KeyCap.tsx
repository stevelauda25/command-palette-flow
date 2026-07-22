interface KeyCapProps {
  children: React.ReactNode;
  className?: string;
}

export function KeyCap({ children, className = "" }: KeyCapProps) {
  return (
    <kbd
      className={`inline-flex h-[26px] min-w-[25.2px] items-center justify-center rounded-[6px] bg-[rgba(116,116,128,0.08)] p-[4px] text-[14px] font-normal leading-none text-[#8E8E93] ${className}`}
    >
      {children}
    </kbd>
  );
}

export function SearchIcon({ className = "h-4 w-4" }: { className?: string }) {
  return <img alt="" className={className} src="/icons/search.svg" />;
}

export function ArrowUpIcon({ className = "h-4 w-4" }: { className?: string }) {
  return <img alt="" className={className} src="/icons/arrow-up.svg" />;
}

export function ArrowDownIcon({ className = "h-4 w-4" }: { className?: string }) {
  return <img alt="" className={className} src="/icons/arrow-down.svg" />;
}
