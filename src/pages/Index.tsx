import { useState } from "react";
import Header from "@/components/Header";
import SignInBanner from "@/components/SignInBanner";
import TabNavigation from "@/components/TabNavigation";
import BottomNavigation from "@/components/BottomNavigation";
import CouponsTab from "@/components/CouponsTab";
import GiftcardsTab from "@/components/GiftcardsTab";
import PaymentOffersTab from "@/components/PaymentOffersTab";

const Index = () => {
  const [activeTab, setActiveTab] = useState("coupons");
  const [isSignedIn, setIsSignedIn] = useState(false);

  return (
    <div className="min-h-screen bg-background max-w-md mx-auto relative">
      <div className="bg-card h-7 flex items-center justify-between px-5 text-xs font-medium">
        <span>9:30</span>
        <div className="flex items-center gap-1.5">
          <svg className="w-4 h-4 text-foreground/70" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 3C7.46 3 3.34 4.78.29 7.67c-.18.18-.29.43-.29.71 0 .28.11.53.29.71l2.48 2.48c.18.18.43.29.71.29.27 0 .52-.11.7-.28.79-.74 1.69-1.36 2.66-1.85.33-.16.56-.5.56-.9v-3.1c1.45-.48 3-.75 4.6-.75s3.15.27 4.6.75v3.1c0 .4.23.74.56.9.98.49 1.87 1.12 2.67 1.85.18.18.43.28.7.28.28 0 .53-.11.71-.29l2.48-2.48c.18-.18.29-.43.29-.71 0-.28-.11-.53-.29-.71C20.66 4.78 16.54 3 12 3z" />
          </svg>
          <div className="w-5 h-2.5 border border-foreground/50 rounded-sm relative">
            <div className="absolute inset-0.5 bg-foreground/60 rounded-[1px]" style={{ width: "70%" }} />
          </div>
        </div>
      </div>

      <Header />

      <div className="bg-card px-4 pt-3 pb-1">
        <h1 className="text-[22px] font-bold">Offers</h1>
      </div>

      <SignInBanner isSignedIn={isSignedIn} onSignIn={() => setIsSignedIn(true)} />
      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />

      <main>
        {activeTab === "coupons" && <CouponsTab />}
        {activeTab === "giftcards" && <GiftcardsTab />}
        {activeTab === "payment" && <PaymentOffersTab />}
      </main>

      <BottomNavigation isSignedIn={isSignedIn} onSignIn={() => setIsSignedIn(true)} />
    </div>
  );
};

export default Index;