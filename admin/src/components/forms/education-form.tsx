"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Loader2Icon } from "lucide-react";
import type { Education, EducationInput } from "@/lib/api";

interface Props {
  initialData?: Education;
  onSubmit: (data: EducationInput) => Promise<void>;
}

function formatDateForInput(d?: string) {
  if (!d) return "";
  return d.split("T")[0];
}

export function EducationForm({ initialData, onSubmit }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<EducationInput>({
    defaultValues: initialData
      ? {
          ...initialData,
          startDate: formatDateForInput(initialData.startDate),
          endDate: formatDateForInput(initialData.endDate),
        }
      : { isCurrent: false },
  });

  useEffect(() => {
    if (initialData) {
      reset({
        ...initialData,
        startDate: formatDateForInput(initialData.startDate),
        endDate: formatDateForInput(initialData.endDate),
      });
    } else {
      reset({ isCurrent: false });
    }
  }, [initialData, reset]);

  const isCurrent = watch("isCurrent");

  const handleFormSubmit = async (data: EducationInput) => {
    await onSubmit(data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="flex flex-col gap-4">
      <div className="space-y-1.5">
        <Label htmlFor="edu-institution">Institution *</Label>
        <Input
          id="edu-institution"
          placeholder="e.g. MIT"
          {...register("institution", { required: "Institution is required" })}
        />
        {errors.institution && (
          <p className="text-xs text-destructive">{errors.institution.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="edu-degree">Degree *</Label>
        <Input
          id="edu-degree"
          placeholder="e.g. B.Tech in Computer Science"
          {...register("degree", { required: "Degree is required" })}
        />
        {errors.degree && (
          <p className="text-xs text-destructive">{errors.degree.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="edu-field">Field of Study</Label>
        <Input
          id="edu-field"
          placeholder="e.g. Computer Science"
          {...register("fieldOfStudy")}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor="edu-start">Start Date *</Label>
          <Input
            id="edu-start"
            type="date"
            {...register("startDate", { required: "Start date is required" })}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="edu-end">End Date</Label>
          <Input
            id="edu-end"
            type="date"
            disabled={isCurrent}
            {...register("endDate")}
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Switch
          id="edu-current"
          checked={isCurrent}
          onCheckedChange={(v) => setValue("isCurrent", !!v)}
        />
        <Label htmlFor="edu-current" className="text-sm">Currently studying here</Label>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="edu-grade">Grade / CGPA</Label>
        <Input id="edu-grade" placeholder="e.g. 8.5 CGPA" {...register("grade")} />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="edu-desc">Description</Label>
        <Textarea
          id="edu-desc"
          placeholder="Brief description..."
          {...register("description")}
        />
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full mt-2">
        {isSubmitting && <Loader2Icon className="size-4 mr-2 animate-spin" />}
        Save Education
      </Button>
    </form>
  );
}
