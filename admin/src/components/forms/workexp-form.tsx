"use client";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Loader2Icon } from "lucide-react";
import type { WorkExp, WorkExpInput } from "@/lib/api";

interface Props {
  initialData?: WorkExp;
  onSubmit: (data: WorkExpInput) => Promise<void>;
}

function formatDateForInput(d?: string) {
  if (!d) return "";
  return d.split("T")[0];
}

export function WorkExpForm({ initialData, onSubmit }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<WorkExpInput & { respString?: string; techString?: string }>({
    defaultValues: initialData
      ? {
          ...initialData,
          startDate: formatDateForInput(initialData.startDate),
          endDate: formatDateForInput(initialData.endDate),
          respString: initialData.responsibilities ? initialData.responsibilities.join("\n") : "",
          techString: initialData.technologies ? initialData.technologies.join(", ") : "",
        }
      : { isCurrent: false },
  });

  useEffect(() => {
    if (initialData) {
      reset({
        ...initialData,
        startDate: formatDateForInput(initialData.startDate),
        endDate: formatDateForInput(initialData.endDate),
        respString: initialData.responsibilities ? initialData.responsibilities.join("\n") : "",
        techString: initialData.technologies ? initialData.technologies.join(", ") : "",
      });
    } else {
      reset({ isCurrent: false });
    }
  }, [initialData, reset]);

  const isCurrent = watch("isCurrent");

  const handleFormSubmit = async (
    data: WorkExpInput & { respString?: string; techString?: string }
  ) => {
    const { respString, techString, ...rest } = data;
    const responsibilities = respString
      ? respString.split("\n").map((r) => r.trim()).filter(Boolean)
      : [];
    const technologies = techString
      ? techString.split(",").map((t) => t.trim()).filter(Boolean)
      : [];
    await onSubmit({ ...rest, responsibilities, technologies });
    reset();
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="flex flex-col gap-4">
      <div className="space-y-1.5">
        <Label htmlFor="we-company">Company *</Label>
        <Input
          id="we-company"
          placeholder="e.g. Google"
          {...register("company", { required: "Company is required" })}
        />
        {errors.company && (
          <p className="text-xs text-destructive">{errors.company.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="we-position">Position *</Label>
        <Input
          id="we-position"
          placeholder="e.g. Software Engineer"
          {...register("position", { required: "Position is required" })}
        />
        {errors.position && (
          <p className="text-xs text-destructive">{errors.position.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="we-location">Location</Label>
        <Input
          id="we-location"
          placeholder="e.g. Bangalore, India"
          {...register("location")}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor="we-start">Start Date *</Label>
          <Input
            id="we-start"
            type="date"
            {...register("startDate", { required: "Start date is required" })}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="we-end">End Date</Label>
          <Input
            id="we-end"
            type="date"
            disabled={isCurrent}
            {...register("endDate")}
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Switch
          id="we-current"
          checked={isCurrent}
          onCheckedChange={(v) => setValue("isCurrent", !!v)}
        />
        <Label htmlFor="we-current" className="text-sm">Currently working here</Label>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="we-desc">Description</Label>
        <Textarea
          id="we-desc"
          placeholder="Brief description..."
          {...register("description")}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="we-resp">Responsibilities (one per line)</Label>
        <Textarea
          id="we-resp"
          placeholder={"Led frontend team\nBuilt microservices\n..."}
          rows={4}
          {...register("respString")}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="we-tech">Technologies (comma separated)</Label>
        <Input
          id="we-tech"
          placeholder="e.g. React, Go, PostgreSQL"
          {...register("techString")}
        />
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full mt-2">
        {isSubmitting && <Loader2Icon className="size-4 mr-2 animate-spin" />}
        Save Work Experience
      </Button>
    </form>
  );
}
