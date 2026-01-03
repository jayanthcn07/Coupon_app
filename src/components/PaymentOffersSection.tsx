import { useToast } from "@/hooks/use-toast";
import { ChevronRight } from "lucide-react";

const paymentOffers = [
  { id: "1", bank: "HDFC Bank", colors: ["bg-red-600", "bg-blue-700"], discount: "10% OFF", description: "On bookings above ₹1500", terms: "Max discount ₹500 • Credit cards only" },
  { id: "2", bank: "ICICI Bank", colors: ["bg-orange-500", "bg-red-600"], discount: "15% OFF", description: "On bookings above ₹2000", terms: "Max discount ₹750 • Debit & Credit" },
  { id: "3", bank: "Paytm", colors: ["bg-sky-500", "bg-sky-600"], discount: "₹100 OFF", description: "First Paytm payment", terms: "New users only • No min booking" },
];

const PaymentOffersSection = () => {
  const { toast } = useToast();

  return (
    <div className="px-4 py-4 border-t border-border/40">
      <h3 className="font-semibold mb-0.5">Payment offers:</h3>
      <p className="text-muted-foreground text-[13px] mb-3">Extra savings with partner banks</p>

      <div className="space-y-2.5">
        {paymentOffers.map((offer) => (
          <button
            key={offer.id}
            onClick={() => toast({ title: `${offer.bank} offer applied`, description: "Discount will be applied at checkout" })}
            className="w-full flex bg-card rounded-xl overflow-hidden shadow-sm border border-border/60 hover:shadow-md transition-all active:scale-[0.99] text-left"
          >
            <div className="bg-gradient-to-b from-zinc-700 via-zinc-800 to-zinc-900 w-14 sm:w-16 flex items-center justify-center py-5">
              <div className="badge-rotate text-white font-bold text-[11px] whitespace-nowrap">{offer.discount}</div>
            </div>

            <div className="flex-1 p-3.5 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="flex items-center gap-0.5">
                    {offer.colors.map((color, i) => (
                      <div key={i} className={`w-3 h-3 ${color} rounded-sm`} />
                    ))}
                  </div>
                  <span className="font-semibold text-sm">{offer.bank}</span>
                </div>
                <p className="text-foreground/80 text-[13px]">{offer.description}</p>
                <p className="text-muted-foreground text-[11px] mt-0.5">{offer.terms}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default PaymentOffersSection;