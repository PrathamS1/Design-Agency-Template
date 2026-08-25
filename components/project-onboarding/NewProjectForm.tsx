"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Sparkles } from "lucide-react";
import { Client } from "@/types/client";
import { Project } from "@/types/project";
import { createProject } from "@/data/mutations/createProject";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ShareableLinkCard } from "./ShareableLinkCard";

const projectSchema = z.object({
  clientId: z.string().min(1, "Please select or create a client"),
  name: z.string().min(3, "Project title must be at least 3 characters"),
  scope: z.string().min(10, "Scope description must be at least 10 characters"),
  deadline: z.string().min(1, "Target deadline is required"),
  budget: z.coerce.number().min(500, "Minimum budget is $500"),
});

type ProjectFormData = z.infer<typeof projectSchema>;

export interface NewProjectFormProps {
  clients: Client[];
}

export const NewProjectForm: React.FC<NewProjectFormProps> = ({ clients }) => {
  const [createdProject, setCreatedProject] = React.useState<Project | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema) as any,
    defaultValues: {
      clientId: clients[0]?.id || "",
      deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      budget: 15000,
    },
  });

  const onSubmit = async (data: ProjectFormData) => {
    setIsLoading(true);
    const newPrj = await createProject({
      clientId: data.clientId,
      name: data.name,
      scope: data.scope,
      deadline: data.deadline,
      budget: data.budget,
    });
    setIsLoading(false);
    setCreatedProject(newPrj);
  };

  if (createdProject) {
    return (
      <div className="space-y-6">
        <ShareableLinkCard
          shareToken={createdProject.shareToken}
          projectName={createdProject.name}
          clientCompany={createdProject.clientCompany}
        />

        <div className="flex justify-end">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              reset();
              setCreatedProject(null);
            }}
          >
            Create Another Project
          </Button>
        </div>
      </div>
    );
  }

  return (
    <Card className="p-6 sm:p-8 border-slate-200 bg-white">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <Select
          label="Client Account"
          error={errors.clientId?.message}
          {...register("clientId")}
        >
          {clients.map((c) => (
            <option key={c.id} value={c.id} className="bg-white text-slate-900">
              {c.company} ({c.name})
            </option>
          ))}
        </Select>

        <Input
          label="Project / Sprint Name"
          placeholder="e.g. Brand Identity & Design System Architecture"
          error={errors.name?.message}
          {...register("name")}
        />

        <Textarea
          label="Preliminary Scope & Objectives"
          rows={4}
          placeholder="Outline deliverables: Figma tokens, design system components, web experience, prototype..."
          error={errors.scope?.message}
          {...register("scope")}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Target Delivery Deadline"
            type="date"
            error={errors.deadline?.message}
            {...register("deadline")}
          />

          <Input
            label="Estimated Budget ($ USD)"
            type="number"
            placeholder="15000"
            error={errors.budget?.message}
            {...register("budget")}
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          size="md"
          isLoading={isLoading}
          className="w-full justify-center gap-2 mt-4 font-semibold shadow-sm"
        >
          <Sparkles className="h-4 w-4" />
          <span>Generate Shareable Project Link</span>
        </Button>
      </form>
    </Card>
  );
};
