import CouponCard from "./CouponCard";
import GiftCardSection from "./GiftCardSection";
import PaymentOffersSection from "./PaymentOffersSection";

const coupons = [
  { code: "LONGSTAY", discount: "₹1,500", discountType: "amount" as const, description: "Stay longer, save more! Get 15% off on bookings of 5+ nights. Planning a month-long stay? Enjoy 20% off automatically applied at checkout." },
  { code: "EARLYBIRD", discount: "₹3,000", discountType: "amount" as const, description: "Book 14 days in advance and unlock this exclusive discount. Perfect for planners who like to lock in the best deals early." },
  { code: "RUSHDEAL", discount: "10%", discountType: "percent" as const, description: "Last-minute plans? No worries. Get flat 10% off on same-day and next-day bookings. Limited availability." },
];

const CouponsTab = () => {
  return (
    <div className="pb-24">
      <div className="px-4 py-4">
        <h3 className="font-semibold mb-3">Sitewide coupons:</h3>
        <div className="space-y-3">
          {coupons.map((coupon) => (
            <CouponCard key={coupon.code} {...coupon} />
          ))}
        </div>
      </div>
      <GiftCardSection />
      <PaymentOffersSection />
    </div>
  );
};

export default CouponsTab;