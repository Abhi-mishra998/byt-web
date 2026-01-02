import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { X, GraduationCap, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { createRegistration } from "@/services/registrationService";

interface CourseRegistrationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onPaymentOpen?: (registrationId: string) => void;
  courseName?: string;
}

const designationOptions = [
  { value: "student", label: "Student" },
  { value: "software-engineer", label: "Software Engineer" },
  { value: "data-scientist", label: "Data Scientist" },
  { value: "ai-engineer", label: "AI Engineer" },
  { value: "manager", label: "Manager" },
  { value: "other", label: "Other" },
];

// Validation schema
const registrationSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, { message: "First name must be at least 2 characters" })
    .max(50, { message: "First name must be less than 50 characters" }),
  lastName: z
    .string()
    .trim()
    .min(2, { message: "Last name must be at least 2 characters" })
    .max(50, { message: "Last name must be less than 50 characters" }),
  whatsappNumber: z
    .string()
    .trim()
    .min(1, { message: "WhatsApp number is required" })
    .regex(/^[0-9+\s-]+$/, { message: "Only numbers, +, spaces, and - are allowed" })
    .min(10, { message: "WhatsApp number must be at least 10 digits" })
    .max(20, { message: "WhatsApp number must be less than 20 characters" }),
  email: z
    .string()
    .trim()
    .min(1, { message: "Email is required" })
    .email({ message: "Please enter a valid email address" })
    .max(100, { message: "Email must be less than 100 characters" }),
  designation: z
    .string()
    .min(1, { message: "Please select a designation" }),
});

type RegistrationFormData = z.infer<typeof registrationSchema>;

export const CourseRegistrationModal = ({
  open,
  onOpenChange,
  onPaymentOpen,
  courseName = "Enterprise Generative AI Engineering",
}: CourseRegistrationModalProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registrationId, setRegistrationId] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isValid },
    reset,
  } = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
    mode: "onChange",
    defaultValues: {
      firstName: "",
      lastName: "",
      whatsappNumber: "",
      email: "",
      designation: "",
    },
  });

  const designation = watch("designation");

  const onSubmit = async (data: RegistrationFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      // Trim all values before submission
      const trimmedData = {
        firstName: data.firstName.trim(),
        lastName: data.lastName.trim(),
        whatsapp: data.whatsappNumber.trim(),
        email: data.email.trim(),
        designation: data.designation,
      };

      // Create registration in Firestore
      const docId = await createRegistration(trimmedData);

      // Store document ID in state
      setRegistrationId(docId);

      toast({
        title: "Registration Successful",
        description: "Your registration has been saved.",
      });

      // Reset form and close modal
      reset();
      onOpenChange(false);
      
      // Open payment modal
      if (onPaymentOpen) {
        onPaymentOpen(docId);
      }
    } catch (error) {
      const errorMessage = error instanceof Error 
        ? error.message 
        : "Something went wrong. Please try again.";
      setSubmitError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      reset();
      setSubmitError(null);
      setRegistrationId(null);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={() => {}}>
      <DialogContent
        className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto p-0 bg-background/95 backdrop-blur-2xl border-border/50"
        onPointerDownOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
        onInteractOutside={(e) => e.preventDefault()}
      >
        {/* Close Button - Only way to close */}
        <button
          onClick={handleClose}
          disabled={isSubmitting}
          className="absolute right-4 top-4 z-50 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative z-10 p-6 sm:p-8">
          <DialogHeader className="text-center mb-6">
            <div className="mx-auto mb-4 w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-lg shadow-primary/20">
              <GraduationCap className="w-7 h-7 text-primary-foreground" />
            </div>
            <DialogTitle className="text-xl sm:text-2xl font-heading font-bold text-foreground">
              Course Registration
            </DialogTitle>
            <p className="text-muted-foreground text-sm mt-2">{courseName}</p>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* First Name & Last Name */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName" className="text-sm font-medium">
                  First Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="firstName"
                  placeholder="John"
                  disabled={isSubmitting}
                  className={`bg-background/50 border-border/50 focus:border-primary/50 transition-colors ${
                    errors.firstName ? "border-destructive focus:border-destructive" : ""
                  }`}
                  {...register("firstName")}
                />
                {errors.firstName && (
                  <p className="text-xs text-destructive">{errors.firstName.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName" className="text-sm font-medium">
                  Last Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="lastName"
                  placeholder="Doe"
                  disabled={isSubmitting}
                  className={`bg-background/50 border-border/50 focus:border-primary/50 transition-colors ${
                    errors.lastName ? "border-destructive focus:border-destructive" : ""
                  }`}
                  {...register("lastName")}
                />
                {errors.lastName && (
                  <p className="text-xs text-destructive">{errors.lastName.message}</p>
                )}
              </div>
            </div>

            {/* WhatsApp Number */}
            <div className="space-y-2">
              <Label htmlFor="whatsappNumber" className="text-sm font-medium">
                WhatsApp Number <span className="text-destructive">*</span>
              </Label>
              <Input
                id="whatsappNumber"
                type="tel"
                placeholder="+91 98765 43210"
                disabled={isSubmitting}
                className={`bg-background/50 border-border/50 focus:border-primary/50 transition-colors ${
                  errors.whatsappNumber ? "border-destructive focus:border-destructive" : ""
                }`}
                {...register("whatsappNumber")}
              />
              {errors.whatsappNumber && (
                <p className="text-xs text-destructive">{errors.whatsappNumber.message}</p>
              )}
            </div>

            {/* Email ID */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Email ID <span className="text-destructive">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="john@example.com"
                disabled={isSubmitting}
                className={`bg-background/50 border-border/50 focus:border-primary/50 transition-colors ${
                  errors.email ? "border-destructive focus:border-destructive" : ""
                }`}
                {...register("email")}
              />
              {errors.email && (
                <p className="text-xs text-destructive">{errors.email.message}</p>
              )}
            </div>

            {/* Designation Dropdown */}
            <div className="space-y-2">
              <Label htmlFor="designation" className="text-sm font-medium">
                Designation <span className="text-destructive">*</span>
              </Label>
              <Select
                value={designation}
                onValueChange={(value) => setValue("designation", value, { shouldValidate: true })}
                disabled={isSubmitting}
              >
                <SelectTrigger
                  className={`bg-background/50 border-border/50 focus:border-primary/50 transition-colors ${
                    errors.designation ? "border-destructive focus:border-destructive" : ""
                  }`}
                >
                  <SelectValue placeholder="Select your designation" />
                </SelectTrigger>
                <SelectContent className="bg-background/95 backdrop-blur-xl border-border">
                  {designationOptions.map((option) => (
                    <SelectItem
                      key={option.value}
                      value={option.value}
                      className="cursor-pointer focus:bg-primary/10"
                    >
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.designation && (
                <p className="text-xs text-destructive">{errors.designation.message}</p>
              )}
            </div>

            {/* Inline Error Message */}
            {submitError && (
              <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20">
                <p className="text-sm text-destructive">{submitError}</p>
              </div>
            )}

            {/* Submit Button */}
            <div className="pt-2">
              <Button
                type="submit"
                variant="glow"
                className="w-full"
                disabled={!isValid || isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  "Continue"
                )}
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};
