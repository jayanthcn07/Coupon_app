import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Sparkles, Check } from "lucide-react";
import { useState } from "react";

const giftCards = [
  { id: "1", brand: "Myntra", logo: "M", bgColor: "bg-pink-100", description: "Fashion voucher on bookings above ₹2000", amount: "₹1,500", badgeColor: "from-teal-400 via-teal-500 to-teal-600" },
  { id: "2", brand: "Hammer", logo: "H", bgColor: "bg-slate-100", description: "Audio accessories voucher • ₹1500+ booking", amount: "₹1,000", badgeColor: "from-slate-500 via-slate-600 to-slate-700" },
];

const GiftCardSection = () => {
  const { toast } = useToast();
  const [collected, setCollected] = useState<string[]>([]);

  const handleCollect = (id: string, brand: string) => {
    if (collected.includes(id)) return;
    setCollected((prev) => [...prev, id]);
    toast({ title: `${brand} voucher collected!`, description: "Check your profile to view saved vouchers" });
  };

  return (
    <div className="px-4 py-4 border-t border-border/40">
      <h3 className="font-semibold mb-0.5">Bonus gift cards:</h3>
      <p className="text-muted-foreground text-[13px] mb-3">Collect these with your next booking</p>

      <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-4 mb-4 border border-amber-200/50">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-muted-foreground text-[13px]">Get vouchers worth up to</span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-2xl font-bold">₹1000</span>
              <Sparkles className="w-4 h-4 text-amber-500" />
            </div>
            <p className="text-muted-foreground text-[11px] mt-0.5">from popular brands</p>
          </div>
          <div className="flex flex-col gap-1.5">
            <div className="bg-emerald-500 text-white text-[11px] font-semibold px-2.5 py-1 rounded-md">₹400</div>
            <div className="bg-blue-500 text-white text-[11px] font-semibold px-2.5 py-1 rounded-md">₹500</div>
          </div>
        </div>
      </div>

      <Button
        onClick={() => toast({ title: "Opening gift cards...", description: "Taking you to available vouchers" })}
        className="w-full bg-primary hover:bg-coral-dark h-11 text-[15px] mb-5 active:scale-[0.98] transition-transform"
      >
        Claim gift cards →
      </Button>

      <div className="space-y-2.5">
        {giftCards.map((card) => (
          <div key={card.id} className="flex bg-card rounded-xl overflow-hidden shadow-sm border border-border/60">
            <div className={`bg-gradient-to-b ${card.badgeColor} w-14 sm:w-16 flex items-center justify-center py-5`}>
              <div className="badge-rotate text-white font-bold text-[13px] whitespace-nowrap drop-shadow-sm">{card.amount}</div>
            </div>

            <div className="flex-1 p-3.5">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <div className={`w-6 h-6 ${card.bgColor} rounded-md flex items-center justify-center`}>
                    <span className="text-[11px] font-bold text-foreground/70">{card.logo}</span>
                  </div>
                  <span className="font-semibold text-sm">{card.brand}</span>
                </div>
                <button
                  onClick={() => handleCollect(card.id, card.brand)}
                  disabled={collected.includes(card.id)}
                  className={`text-[13px] font-medium transition-all ${
                    collected.includes(card.id) ? "text-green-600 flex items-center gap-1" : "text-primary hover:text-coral-dark active:scale-95"
                  }`}
                >
                  {collected.includes(card.id) ? <><Check className="w-3.5 h-3.5" /> Saved</> : "Collect"}
                </button>
              </div>
              <p className="text-muted-foreground text-[13px]">{card.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GiftCardSection;