"use client";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Loader2Icon, XIcon } from "lucide-react";
import CloudinaryUploadButton from "@/components/ui/CloudnaryButton";
import type { Project, ProjectInput } from "@/lib/api";

interface Props {
  initialData?: Project;
  onSubmit: (data: ProjectInput) => Promise<void>;
}

export function ProjectForm({ initialData, onSubmit }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ProjectInput & { techString?: string }>({
    defaultValues: initialData
      ? {
          ...initialData,
          techString: initialData.technologies ? initialData.technologies.join(", ") : "",
        }
      : { isFeatured: false, order: 0, images: [] },
  });

  useEffect(() => {
    if (initialData) {
      reset({
        ...initialData,
        techString: initialData.technologies ? initialData.technologies.join(", ") : "",
      });
    } else {
      reset({ isFeatured: false, order: 0, images: [] });
    }
  }, [initialData, reset]);

  const isFeatured = watch("isFeatured");
  const images = watch("images") || [];

  const handleFormSubmit = async (data: ProjectInput & { techString?: string }) => {
    const { techString, ...rest } = data;
    const technologies = techString
      ? techString.split(",").map((t) => t.trim()).filter(Boolean)
      : [];
    await onSubmit({ ...rest, technologies });
    reset();
  };

  const handleImageUpload = (url: string) => {
    setValue("images", [...images, url]);
  };

  const removeImage = (index: number) => {
    setValue("images", images.filter((_, i) => i !== index));
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="flex flex-col gap-4">
      <div className="space-y-1.5">
        <Label htmlFor="proj-title">Title *</Label>
        <Input
          id="proj-title"
          placeholder="e.g. E-commerce Platform"
          {...register("title", { required: "Title is required" })}
        />
        {errors.title && (
          <p className="text-xs text-destructive">{errors.title.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="proj-desc">Description *</Label>
        <Textarea
          id="proj-desc"
          placeholder="Describe your project..."
          {...register("description", { required: "Description is required" })}
        />
        {errors.description && (
          <p className="text-xs text-destructive">{errors.description.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="proj-tech">Technologies (comma separated)</Label>
        <Input
          id="proj-tech"
          placeholder="e.g. React, Node.js, MongoDB"
          {...register("techString")}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor="proj-live">Live URL</Label>
          <Input
            id="proj-live"
            placeholder="https://..."
            {...register("liveUrl")}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="proj-github">GitHub URL</Label>
          <Input
            id="proj-github"
            placeholder="https://github.com/..."
            {...register("githubUrl")}
          />
        </div>
      </div>

      <div className="space-y-3">
        <Label>Project Images</Label>
        
        {images.length > 0 && (
          <div className="grid grid-cols-3 gap-2">
            {images.map((img, index) => (
              <div key={index} className="relative group rounded-md overflow-hidden border">
                <img src={img} alt={`Project ${index}`} className="w-full h-20 object-cover" />
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="absolute top-1 right-1 p-1 bg-black/50 hover:bg-destructive rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <XIcon className="size-3" />
                </button>
              </div>
            ))}
          </div>
        )}
        
        <div className="flex gap-2">
          <CloudinaryUploadButton onUploadSuccess={handleImageUpload} className="w-full" />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Switch
          id="proj-featured"
          checked={isFeatured}
          onCheckedChange={(v) => setValue("isFeatured", !!v)}
        />
        <Label htmlFor="proj-featured" className="text-sm">Featured Project</Label>
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full mt-2">
        {isSubmitting && <Loader2Icon className="size-4 mr-2 animate-spin" />}
        Save Project
      </Button>
    </form>
  );
}
