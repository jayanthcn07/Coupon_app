const tabs = [
  { id: "coupons", label: "Coupons" },
  { id: "giftcards", label: "Giftcards" },
  { id: "payment", label: "Payment Offers" },
];

interface TabNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const TabNavigation = ({ activeTab, onTabChange }: TabNavigationProps) => {
  return (
    <div className="bg-card border-b border-border/50 flex">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`flex-1 py-3 px-2 text-[13px] sm:text-sm font-medium transition-all relative active:bg-muted/30 ${
            activeTab === tab.id ? "text-foreground" : "text-muted-foreground"
          }`}
        >
          {tab.label}
          {activeTab === tab.id && (
            <span className="absolute bottom-0 left-2 right-2 h-[2px] bg-primary rounded-t-full" />
          )}
        </button>
      ))}
    </div>
  );
};

export default TabNavigation;