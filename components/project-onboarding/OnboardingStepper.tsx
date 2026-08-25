"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BUDGET_RANGES, TIMELINE_OPTIONS } from "@/lib/constants";
import { Card } from "@/components/ui/Card";
import { OnboardingSidebar } from "./OnboardingSidebar";
import { StepperFooter } from "./StepperFooter";
import { OnboardingStep1_ClientInfo, Step1Data } from "./OnboardingStep1_ClientInfo";
import { OnboardingStep2_ProjectDetails, Step2Data } from "./OnboardingStep2_ProjectDetails";
import { OnboardingStep3_Confirmation, Step3Data } from "./OnboardingStep3_Confirmation";

export interface OnboardingStepperProps {
  projectName: string;
  clientCompany?: string;
  onSubmit: (data: {
    businessInfo: Step1Data;
    goals: { primaryObjective: string; competitors?: string; keyDeliverables: string[] };
    brandAssetsLinks: { figmaOrDriveUrl?: string; brandGuidelinesUrl?: string; additionalNotes?: string };
    budgetConfirmation: string;
    timelinePreference: string;
  }) => Promise<void>;
  isLoading?: boolean;
}

export const OnboardingStepper: React.FC<OnboardingStepperProps> = ({
  projectName,
  clientCompany,
  onSubmit,
  isLoading = false,
}) => {
  const [currentStep, setCurrentStep] = React.useState(1);
  const [direction, setDirection] = React.useState(1);
  const [step1Data, setStep1Data] = React.useState<Step1Data>({
    companyName: clientCompany || "",
    website: "",
    industry: "",
    targetAudience: "",
  });
  const [step2Data, setStep2Data] = React.useState<Step2Data>({
    primaryObjective: "",
    competitors: "",
    figmaOrDriveUrl: "",
    brandGuidelinesUrl: "",
    additionalNotes: "",
  });
  const [step3Data, setStep3Data] = React.useState<Step3Data>({
    budgetConfirmation: BUDGET_RANGES[1],
    timelinePreference: TIMELINE_OPTIONS[1],
    agreeToTerms: true,
  });
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const validateCurrentStep = () => {
    const errs: Record<string, string> = {};
    if (currentStep === 1) {
      if (!step1Data.companyName.trim()) errs.companyName = "Company name is required";
      if (!step1Data.industry.trim()) errs.industry = "Industry is required";
      if (!step1Data.targetAudience.trim()) errs.targetAudience = "Target audience is required";
    } else if (currentStep === 2) {
      if (!step2Data.primaryObjective.trim()) errs.primaryObjective = "Primary objective is required";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (validateCurrentStep()) {
      setDirection(1);
      setCurrentStep((prev) => Math.min(prev + 1, 3));
    }
  };

  const handleBack = () => {
    setErrors({});
    setDirection(-1);
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    if (!validateCurrentStep()) return;
    await onSubmit({
      businessInfo: step1Data,
      goals: {
        primaryObjective: step2Data.primaryObjective,
        competitors: step2Data.competitors,
        keyDeliverables: ["Figma Design System", "High-fidelity Prototype", "Production Specs"],
      },
      brandAssetsLinks: {
        figmaOrDriveUrl: step2Data.figmaOrDriveUrl,
        brandGuidelinesUrl: step2Data.brandGuidelinesUrl,
        additionalNotes: step2Data.additionalNotes,
      },
      budgetConfirmation: step3Data.budgetConfirmation,
      timelinePreference: step3Data.timelinePreference,
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start w-full">
      {/* Left Sticky Sidebar (Col 1-4) */}
      <div className="lg:col-span-4 sticky top-24">
        <OnboardingSidebar
          projectName={projectName}
          clientCompany={clientCompany}
          currentStep={currentStep}
        />
      </div>

      {/* Right Form Card (Col 5-12) */}
      <div className="lg:col-span-8">
        <Card className="p-6 sm:p-10 border-slate-200 bg-white shadow-md">
          <div className="min-h-[320px] relative">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentStep}
                custom={direction}
                initial={{ opacity: 0, x: direction > 0 ? 16 : -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -16 : 16 }}
                transition={{ duration: 0.2 }}
              >
                {currentStep === 1 && (
                  <OnboardingStep1_ClientInfo data={step1Data} onChange={setStep1Data} errors={errors} />
                )}
                {currentStep === 2 && (
                  <OnboardingStep2_ProjectDetails data={step2Data} onChange={setStep2Data} errors={errors} />
                )}
                {currentStep === 3 && (
                  <OnboardingStep3_Confirmation data={step3Data} onChange={setStep3Data} errors={errors} />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <StepperFooter
            currentStep={currentStep}
            isLoading={isLoading}
            onBack={handleBack}
            onNext={handleNext}
            onSubmit={handleSubmit}
          />
        </Card>
      </div>
    </div>
  );
};
