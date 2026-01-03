import { Menu } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Header = () => {
  const { toast } = useToast();

  return (
    <header className="sticky top-0 z-50 bg-card px-4 py-2.5 flex items-center justify-between border-b border-border/50">
      <div className="flex items-center gap-1.5">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M4 21V8L12 3L20 8V21H14V14H10V21H4Z" />
        </svg>
        <span className="text-[17px] font-bold tracking-tight">SPACEZ</span>
      </div>
      <button
        onClick={() => toast({ title: "Menu", description: "Navigation drawer would open here" })}
        className="p-2 -mr-2 hover:bg-muted/60 rounded-lg transition-colors active:scale-95"
      >
        <Menu className="w-5 h-5" />
      </button>
    </header>
  );
};

export default Header;