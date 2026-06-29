"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Loader2Icon } from "lucide-react";
import type { Skill, SkillInput } from "@/lib/api";

interface Props {
  initialData?: Skill;
  onSubmit: (data: SkillInput) => Promise<void>;
}

export function SkillForm({ initialData, onSubmit }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SkillInput>({
    defaultValues: initialData || { proficiency: 50, order: 0 },
  });

  useEffect(() => {
    if (initialData) {
      reset(initialData);
    } else {
      reset({ proficiency: 50, order: 0 });
    }
  }, [initialData, reset]);

  const handleFormSubmit = async (data: SkillInput) => {
    await onSubmit({ ...data, proficiency: Number(data.proficiency) });
    reset();
  };

  const icon = watch("icon");

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="flex flex-col gap-4">
      <div className="space-y-1.5">
        <Label htmlFor="skill-name">Name *</Label>
        <Input
          id="skill-name"
          placeholder="e.g. React"
          {...register("name", { required: "Skill name is required" })}
        />
        {errors.name && (
          <p className="text-xs text-destructive">{errors.name.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="skill-cat">Category *</Label>
        <Input
          id="skill-cat"
          placeholder="e.g. Frontend, Backend, DevOps"
          {...register("category", { required: "Category is required" })}
        />
        {errors.category && (
          <p className="text-xs text-destructive">{errors.category.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="skill-prof">Proficiency (0–100)</Label>
        <Input
          id="skill-prof"
          type="number"
          min={0}
          max={100}
          {...register("proficiency", { min: 0, max: 100 })}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="skill-icon">Icon (class or URL)</Label>
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center size-10 rounded-md border shrink-0 bg-muted/20 overflow-hidden">
            {icon ? (
              <>
                <img
                  src={icon}
                  alt="Skill icon preview"
                  className="size-6 object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    const span = e.currentTarget.nextElementSibling as HTMLSpanElement;
                    if (span) span.style.display = "block";
                  }}
                />
                <span className="text-[10px] text-muted-foreground font-medium text-center hidden">no_icon</span>
              </>
            ) : (
              <span className="text-[10px] text-muted-foreground font-medium text-center">no_icon</span>
            )}
          </div>
          <Input id="skill-icon" placeholder="e.g. devicon-react-original or https://..." {...register("icon")} className="flex-1" />
        </div>
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full mt-2">
        {isSubmitting && <Loader2Icon className="size-4 mr-2 animate-spin" />}
        Save Skill
      </Button>
    </form>
  );
}
