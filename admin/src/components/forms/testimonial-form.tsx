"use client";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Loader2Icon } from "lucide-react";
import CloudinaryUploadButton from "@/components/ui/CloudnaryButton";
import type { Testimonial, TestimonialInput } from "@/lib/api";

interface Props {
  initialData?: Testimonial;
  onSubmit: (data: TestimonialInput) => Promise<void>;
}

export function TestimonialForm({ initialData, onSubmit }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<TestimonialInput>({
    defaultValues: initialData || { rating: 5, isFeatured: false },
  });

  useEffect(() => {
    if (initialData) {
      reset(initialData);
    } else {
      reset({ rating: 5, isFeatured: false });
    }
  }, [initialData, reset]);

  const isFeatured = watch("isFeatured");
  const avatar = watch("avatar");

  const handleFormSubmit = async (data: TestimonialInput) => {
    await onSubmit({ ...data, rating: Number(data.rating) });
    reset();
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="flex flex-col gap-4">
      <div className="space-y-1.5">
        <Label htmlFor="test-name">Client Name *</Label>
        <Input
          id="test-name"
          placeholder="e.g. John Doe"
          {...register("clientName", { required: "Client name is required" })}
        />
        {errors.clientName && (
          <p className="text-xs text-destructive">{errors.clientName.message}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor="test-company">Company</Label>
          <Input id="test-company" placeholder="e.g. Acme Inc" {...register("company")} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="test-position">Position</Label>
          <Input id="test-position" placeholder="e.g. CEO" {...register("position")} />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="test-feedback">Feedback *</Label>
        <Textarea
          id="test-feedback"
          placeholder="Client's feedback..."
          rows={4}
          {...register("feedback", { required: "Feedback is required" })}
        />
        {errors.feedback && (
          <p className="text-xs text-destructive">{errors.feedback.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="test-avatar">Avatar URL</Label>
        <div className="flex gap-2">
          <Input id="test-avatar" placeholder="https://..." {...register("avatar")} className="flex-1" />
          <CloudinaryUploadButton onUploadSuccess={(url) => setValue("avatar", url)} />
        </div>
        {avatar && (
          <div className="relative mt-2 rounded-full overflow-hidden border w-16 h-16 bg-muted/20">
            <img src={avatar} alt="Avatar preview" className="w-full h-full object-cover" />
          </div>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="test-rating">Rating (1–5)</Label>
        <Input
          id="test-rating"
          type="number"
          min={1}
          max={5}
          {...register("rating", { min: 1, max: 5 })}
        />
      </div>

      <div className="flex items-center gap-2">
        <Switch
          id="test-featured"
          checked={isFeatured}
          onCheckedChange={(v) => setValue("isFeatured", !!v)}
        />
        <Label htmlFor="test-featured" className="text-sm">Featured Testimonial</Label>
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full mt-2">
        {isSubmitting && <Loader2Icon className="size-4 mr-2 animate-spin" />}
        Save Testimonial
      </Button>
    </form>
  );
}
