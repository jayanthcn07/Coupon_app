import { Search, Tag, CalendarDays, Heart, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const navItems = [
  { id: "explore", label: "Explore", icon: Search },
  { id: "offers", label: "Offers", icon: Tag, active: true },
  { id: "bookings", label: "Bookings", icon: CalendarDays },
  { id: "wishlist", label: "Wishlist", icon: Heart },
  { id: "profile", label: "Profile", icon: User },
];

interface BottomNavigationProps {
  isSignedIn: boolean;
  onSignIn: () => void;
}

const BottomNavigation = ({ isSignedIn, onSignIn }: BottomNavigationProps) => {
  const { toast } = useToast();

  const handleNavClick = (id: string, label: string) => {
    if (id === "profile" && !isSignedIn) {
      onSignIn();
      toast({ title: "Welcome back!", description: "You're now signed in" });
      return;
    }
    if (id !== "offers") {
      toast({ title: label, description: `Opening ${label.toLowerCase()}...` });
    }
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border/50 z-50">
      <div className="max-w-md mx-auto flex items-center justify-around px-1 pt-1.5 pb-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleNavClick(item.id, item.label)}
            className={`flex flex-col items-center gap-0.5 py-1.5 px-3 rounded-lg transition-colors active:scale-95 ${
              item.active ? "text-primary" : "text-muted-foreground active:text-foreground"
            }`}
          >
            <item.icon className="w-5 h-5" strokeWidth={item.active ? 2.5 : 2} />
            <span className="text-[10px] font-medium">
              {item.id === "profile" && !isSignedIn ? "Sign In" : item.label}
            </span>
          </button>
        ))}
      </div>
      <div className="flex justify-center pb-2 pt-1">
        <div className="w-28 h-1 bg-foreground/10 rounded-full" />
      </div>
    </nav>
  );
};

export default BottomNavigation;