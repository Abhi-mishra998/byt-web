import { useState } from "react";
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
import { X, GraduationCap } from "lucide-react";

interface CourseRegistrationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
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

export const CourseRegistrationModal = ({
  open,
  onOpenChange,
  courseName = "Enterprise Generative AI Engineering",
}: CourseRegistrationModalProps) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    whatsappNumber: "",
    email: "",
    designation: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleDesignationChange = (value: string) => {
    setFormData((prev) => ({ ...prev, designation: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // No submission logic yet - UI only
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
          onClick={() => onOpenChange(false)}
          className="absolute right-4 top-4 z-50 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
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

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* First Name & Last Name */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName" className="text-sm font-medium">
                  First Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="John"
                  className="bg-background/50 border-border/50 focus:border-primary/50 transition-colors"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName" className="text-sm font-medium">
                  Last Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Doe"
                  className="bg-background/50 border-border/50 focus:border-primary/50 transition-colors"
                />
              </div>
            </div>

            {/* WhatsApp Number */}
            <div className="space-y-2">
              <Label htmlFor="whatsappNumber" className="text-sm font-medium">
                WhatsApp Number
              </Label>
              <Input
                id="whatsappNumber"
                name="whatsappNumber"
                type="tel"
                value={formData.whatsappNumber}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className="bg-background/50 border-border/50 focus:border-primary/50 transition-colors"
              />
            </div>

            {/* Email ID */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Email ID
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className="bg-background/50 border-border/50 focus:border-primary/50 transition-colors"
              />
            </div>

            {/* Designation Dropdown */}
            <div className="space-y-2">
              <Label htmlFor="designation" className="text-sm font-medium">
                Designation
              </Label>
              <Select
                value={formData.designation}
                onValueChange={handleDesignationChange}
              >
                <SelectTrigger className="bg-background/50 border-border/50 focus:border-primary/50 transition-colors">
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
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <Button type="submit" variant="glow" className="w-full">
                Submit Registration
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};
