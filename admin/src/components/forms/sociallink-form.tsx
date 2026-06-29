"use client";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Loader2Icon } from "lucide-react";
import type { SocialLink, SocialLinkInput } from "@/lib/api";

interface Props {
  initialData?: SocialLink;
  onSubmit: (data: SocialLinkInput) => Promise<void>;
}

export function SocialLinkForm({ initialData, onSubmit }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<SocialLinkInput>({
    defaultValues: initialData || { isActive: true },
  });

  useEffect(() => {
    if (initialData) {
      reset(initialData);
    } else {
      reset({ isActive: true });
    }
  }, [initialData, reset]);

  const isActive = watch("isActive");

  const handleFormSubmit = async (data: SocialLinkInput) => {
    await onSubmit(data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="flex flex-col gap-4">
      <div className="space-y-1.5">
        <Label htmlFor="sl-platform">Platform *</Label>
        <Input
          id="sl-platform"
          placeholder="e.g. GitHub, LinkedIn, Twitter"
          {...register("platform", { required: "Platform is required" })}
        />
        {errors.platform && (
          <p className="text-xs text-destructive">{errors.platform.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="sl-url">URL *</Label>
        <Input
          id="sl-url"
          placeholder="https://github.com/username"
          {...register("url", { required: "URL is required" })}
        />
        {errors.url && (
          <p className="text-xs text-destructive">{errors.url.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="sl-icon">Icon (class or URL)</Label>
        <Input id="sl-icon" placeholder="e.g. lucide-github" {...register("icon")} />
      </div>

      <div className="flex items-center gap-2">
        <Switch
          id="sl-active"
          checked={isActive}
          onCheckedChange={(v) => setValue("isActive", !!v)}
        />
        <Label htmlFor="sl-active" className="text-sm">Active</Label>
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full mt-2">
        {isSubmitting && <Loader2Icon className="size-4 mr-2 animate-spin" />}
        Save Social Link
      </Button>
    </form>
  );
}
