import * as React from "react";
import { ArrowLeft, ArrowRight, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";

export interface StepperFooterProps {
  currentStep: number;
  isLoading?: boolean;
  onBack: () => void;
  onNext: () => void;
  onSubmit: () => void;
}

export const StepperFooter: React.FC<StepperFooterProps> = ({
  currentStep,
  isLoading = false,
  onBack,
  onNext,
  onSubmit,
}) => {
  return (
    <div className="flex items-center justify-between pt-8 border-t border-slate-100 mt-8">
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={onBack}
        disabled={currentStep === 1 || isLoading}
        className="gap-1.5"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Previous Step</span>
      </Button>

      {currentStep < 3 ? (
        <Button type="button" variant="primary" size="sm" onClick={onNext} className="gap-1.5 font-semibold">
          <span>Next Step</span>
          <ArrowRight className="h-4 w-4" />
        </Button>
      ) : (
        <Button
          type="button"
          variant="primary"
          size="md"
          isLoading={isLoading}
          onClick={onSubmit}
          className="gap-2 shadow-md font-semibold"
        >
          <span>Submit Onboarding</span>
          <Send className="h-4 w-4" />
        </Button>
      )}
    </div>
  );
};
