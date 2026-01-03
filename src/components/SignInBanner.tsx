import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface SignInBannerProps {
  isSignedIn: boolean;
  onSignIn: () => void;
}

const SignInBanner = ({ isSignedIn, onSignIn }: SignInBannerProps) => {
  const { toast } = useToast();

  if (isSignedIn) {
    return (
      <div className="px-4 py-2.5 bg-card">
        <p className="text-muted-foreground text-sm">Book directly with us to get exclusive benefits</p>
      </div>
    );
  }

  return (
    <div className="px-4 py-4 bg-card">
      <p className="text-muted-foreground text-sm mb-3">Sign in to unlock exclusive member rewards</p>
      <Button
        onClick={() => {
          onSignIn();
          toast({ title: "Welcome back!", description: "You now have access to exclusive member offers" });
        }}
        className="w-full bg-primary hover:bg-coral-dark h-11 text-[15px] active:scale-[0.98] transition-transform"
      >
        Sign in
      </Button>
    </div>
  );
};

export default SignInBanner;