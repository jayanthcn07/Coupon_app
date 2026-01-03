import { Copy, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

interface CouponCardProps {
  code: string;
  discount: string;
  discountType: "amount" | "percent";
  description: string;
}

const CouponCard = ({ code, discount, discountType, description }: CouponCardProps) => {
  const { toast } = useToast();
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    toast({ title: "Copied!", description: `${code} is ready to paste` });
    setTimeout(() => setCopied(false), 2000);
  };

  const getBadgeStyle = () => {
    if (discountType === "percent") return "from-orange-400 via-orange-500 to-orange-600";
    const amount = parseInt(discount.replace(/[₹,]/g, ""));
    if (amount >= 3000) return "from-yellow-500 via-amber-500 to-amber-600";
    return "from-zinc-400 via-zinc-500 to-zinc-600";
  };

  return (
    <div className="flex bg-card rounded-xl overflow-hidden shadow-sm border border-border/60 hover:shadow-md transition-shadow">
      <div className={`bg-gradient-to-b ${getBadgeStyle()} w-14 sm:w-16 flex items-center justify-center py-5`}>
        <div className="badge-rotate text-white font-bold text-[13px] whitespace-nowrap drop-shadow-sm">
          {discountType === "percent" ? `Flat ${discount}` : discount}
        </div>
      </div>

      <div className="flex-1 p-3.5 sm:p-4">
        <div className="flex items-center justify-between mb-1.5">
          <span className="font-bold tracking-wide text-[15px]">{code}</span>
          <button
            onClick={handleCopy}
            className={`flex items-center gap-1 text-sm font-medium transition-all ${
              copied ? "text-green-600" : "text-primary hover:text-coral-dark active:scale-95"
            }`}
          >
            {copied ? <><Check className="w-3.5 h-3.5" /> Done</> : <><Copy className="w-3.5 h-3.5" /> Copy</>}
          </button>
        </div>

        <p className={`text-muted-foreground text-[13px] leading-relaxed ${!expanded && "line-clamp-2"}`}>
          {description}
        </p>

        <button
          onClick={() => setExpanded(!expanded)}
          className="text-foreground/80 text-[13px] font-medium mt-1.5 hover:text-primary transition-colors"
        >
          {expanded ? "Less" : "Read more"}
        </button>
      </div>
    </div>
  );
};

export default CouponCard;