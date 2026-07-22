import { CommandPalette } from "./components/command-palette/CommandPalette";
import { StartPage } from "./components/start-page/StartPage";
import { useCommandPalette } from "./hooks/useCommandPalette";
import type { CommandItem } from "./types";

export default function App() {
  const palette = useCommandPalette();

  const handleHoverItem = (index: number) => {
    palette.enterHover(index);
  };

  const handleLeaveHover = () => {
    palette.leaveHover();
  };

  const handleSelectItem = (item: CommandItem) => {
    palette.setActiveIndex(palette.filteredItems.findIndex((i) => i.id === item.id));
  };

  return (
    <div className="flex min-h-full items-center justify-center bg-[#FAFAFA] p-8">
      <StartPage
        onOpenCommand={palette.open}
        hidden={palette.isOpen && !palette.isClosing}
      />
      {palette.isOpen ? (
        <CommandPalette
          phase={palette.phase}
          closing={palette.isClosing}
          query={palette.query}
          activeIndex={palette.activeIndex}
          hoverIndex={palette.hoverIndex}
          isFallback={palette.isFallback}
          items={palette.filteredItems}
          onQueryChange={palette.setQuery}
          onHoverItem={handleHoverItem}
          onLeaveHover={handleLeaveHover}
          onSelectItem={handleSelectItem}
          onClose={palette.close}
          triggerRect={palette.triggerRect}
        />
      ) : null}
    </div>
  );
}
