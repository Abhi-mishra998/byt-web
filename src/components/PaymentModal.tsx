import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { X, CreditCard, Loader2, Shield, CheckCircle } from "lucide-react";

interface PaymentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  registrationId: string;
  courseName?: string;
  price?: number;
}

export const PaymentModal = ({
  open,
  onOpenChange,
  registrationId,
  courseName = "Enterprise Generative AI",
  price = 40000,
}: PaymentModalProps) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const formattedPrice = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

  const handlePayment = async () => {
    setIsProcessing(true);
    // Razorpay integration will be added here
    console.log("Payment initiated for registration:", registrationId);
    // Simulating a brief delay for demo purposes
    setTimeout(() => {
      setIsProcessing(false);
    }, 1000);
  };

  const handleClose = () => {
    if (!isProcessing) {
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={() => {}}>
      <DialogContent
        className="sm:max-w-[440px] p-0 bg-background/95 backdrop-blur-2xl border-border/50 overflow-hidden"
        onPointerDownOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
        onInteractOutside={(e) => e.preventDefault()}
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          disabled={isProcessing}
          className="absolute right-4 top-4 z-50 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header with gradient accent */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent" />
          <div className="relative p-6 sm:p-8 pb-4">
            <DialogHeader className="text-center">
              <div className="mx-auto mb-4 w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-lg shadow-primary/20">
                <CreditCard className="w-7 h-7 text-primary-foreground" />
              </div>
              <DialogTitle className="text-xl sm:text-2xl font-heading font-bold text-foreground">
                Complete Payment
              </DialogTitle>
            </DialogHeader>
          </div>
        </div>

        {/* Content */}
        <div className="px-6 sm:px-8 pb-6 sm:pb-8 space-y-6">
          {/* Course Details Card */}
          <div className="rounded-xl border border-border/50 bg-muted/30 p-4 space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
                  Course
                </p>
                <p className="font-medium text-foreground">{courseName}</p>
              </div>
              <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            </div>
            
            <div className="pt-3 border-t border-border/50">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">Total Amount</p>
                <p className="text-2xl font-bold text-foreground">{formattedPrice}</p>
              </div>
            </div>
          </div>

          {/* Security Badge */}
          <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <Shield className="w-4 h-4" />
            <span>Secure payment powered by Razorpay</span>
          </div>

          {/* Payment Button */}
          <Button
            variant="glow"
            className="w-full h-12 text-base"
            onClick={handlePayment}
            disabled={isProcessing}
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Processing...
              </>
            ) : (
              <>Pay {formattedPrice}</>
            )}
          </Button>

          {/* Terms note */}
          <p className="text-xs text-center text-muted-foreground">
            By proceeding, you agree to our terms and conditions
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};
