"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, CheckCircle2 } from "lucide-react";
import { BUDGET_RANGES, TIMELINE_OPTIONS } from "@/lib/constants";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  company: z.string().min(1, "Company name is required"),
  budget: z.string().min(1, "Please select a budget range"),
  timeline: z.string().min(1, "Please select a timeline"),
  message: z.string().min(10, "Please provide more project detail (at least 10 characters)"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export const ContactForm: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      budget: BUDGET_RANGES[0],
      timeline: TIMELINE_OPTIONS[0],
    },
  });

  const onSubmit = async () => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsSubmitting(false);
    setIsSubmitted(true);
    reset();
  };

  return (
    <div className="relative min-h-[440px]">
      <AnimatePresence mode="wait">
        {isSubmitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.98, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -6 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
          >
            <Card className="p-10 text-center border-slate-200 bg-white" dotsAccent>
              <div className="h-14 w-14 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto mb-5 shadow-2xs">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h3 className="text-2xl font-bold text-slate-950 mb-2">Inquiry Received</h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto mb-8 font-normal text-pretty">
                Thank you for reaching out. A studio principal will review your product parameters and reply within 24 hours.
              </p>
              <Button onClick={() => setIsSubmitted(false)} variant="outline" size="sm">
                Send another message
              </Button>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <Card className="p-8 sm:p-10 border-slate-200 bg-white" dotsAccent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Input label="Your Name *" placeholder="Satoshi Nakamoto" {...register("name")} error={errors.name?.message} />
                  <Input label="Work Email *" type="email" placeholder="satoshi@domain.com" {...register("email")} error={errors.email?.message} />
                </div>

                <Input label="Company / Project *" placeholder="e.g. Acme Protocol / SaaS" {...register("company")} error={errors.company?.message} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Select label="Budget Allocation *" {...register("budget")} error={errors.budget?.message}>
                    {BUDGET_RANGES.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </Select>

                  <Select label="Target Timeline *" {...register("timeline")} error={errors.timeline?.message}>
                    {TIMELINE_OPTIONS.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </Select>
                </div>

                <Textarea label="Project Scope & Goals *" placeholder="Tell us about what you are building..." rows={4} {...register("message")} error={errors.message?.message} />

                <Button type="submit" variant="primary" size="lg" isLoading={isSubmitting} className="w-full justify-center gap-2 rounded-2xl font-semibold">
                  <span>Submit Sprint Inquiry</span>
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
