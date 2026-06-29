"use client";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Loader2Icon } from "lucide-react";
import CloudinaryUploadButton from "@/components/ui/CloudnaryButton";
import type { Resume, ResumeInput } from "@/lib/api";

interface Props {
  initialData?: Resume;
  onSubmit: (data: ResumeInput) => Promise<void>;
}

export function ResumeForm({ initialData, onSubmit }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ResumeInput>({
    defaultValues: initialData || { isActive: false },
  });

  useEffect(() => {
    if (initialData) {
      reset(initialData);
    } else {
      reset({ isActive: false });
    }
  }, [initialData, reset]);

  const isActive = watch("isActive");

  const handleFormSubmit = async (data: ResumeInput) => {
    await onSubmit(data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="flex flex-col gap-4">
      <div className="space-y-1.5">
        <Label htmlFor="res-title">Title *</Label>
        <Input
          id="res-title"
          placeholder="e.g. Full Stack Developer Resume"
          {...register("title", { required: "Title is required" })}
        />
        {errors.title && (
          <p className="text-xs text-destructive">{errors.title.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="res-url">File URL *</Label>
        <div className="flex gap-2">
          <Input
            id="res-url"
            placeholder="https://drive.google.com/..."
            {...register("fileUrl", { required: "File URL is required" })}
            className="flex-1"
          />
          <CloudinaryUploadButton onUploadSuccess={(url) => setValue("fileUrl", url)} />
        </div>
        {errors.fileUrl && (
          <p className="text-xs text-destructive">{errors.fileUrl.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="res-version">Version</Label>
        <Input id="res-version" placeholder="e.g. v2.1" {...register("version")} />
      </div>

      <div className="flex items-center gap-2">
        <Switch
          id="res-active"
          checked={isActive}
          onCheckedChange={(v) => setValue("isActive", !!v)}
        />
        <Label htmlFor="res-active" className="text-sm">Set as Active Resume</Label>
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full mt-2">
        {isSubmitting && <Loader2Icon className="size-4 mr-2 animate-spin" />}
        Save Resume
      </Button>
    </form>
  );
}
