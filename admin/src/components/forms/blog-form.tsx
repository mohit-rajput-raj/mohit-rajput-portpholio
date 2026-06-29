"use client";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Loader2Icon } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import CloudinaryUploadButton from "@/components/ui/CloudnaryButton";
import type { Blog, BlogInput } from "@/lib/api";

interface Props {
  initialData?: Blog;
  onSubmit: (data: BlogInput) => Promise<void>;
}

export function BlogForm({ initialData, onSubmit }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<BlogInput & { tagsString?: string }>({
    defaultValues: initialData
      ? {
          ...initialData,
          tagsString: initialData.tags ? initialData.tags.join(", ") : "",
        }
      : { status: "draft", author: "Admin" },
  });

  useEffect(() => {
    if (initialData) {
      reset({
        ...initialData,
        tagsString: initialData.tags ? initialData.tags.join(", ") : "",
      });
    } else {
      reset({ status: "draft", author: "Admin" });
    }
  }, [initialData, reset]);

  const status = watch("status");
  const coverImage = watch("coverImage");

  const handleFormSubmit = async (data: BlogInput & { tagsString?: string }) => {
    const { tagsString, ...rest } = data;
    const tags = tagsString
      ? tagsString.split(",").map((t) => t.trim()).filter(Boolean)
      : [];
    // Auto-generate slug from title
    const slug =
      rest.slug ||
      rest.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
    await onSubmit({ ...rest, tags, slug });
    reset();
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="flex flex-col gap-4">
      <div className="space-y-1.5">
        <Label htmlFor="blog-title">Title *</Label>
        <Input
          id="blog-title"
          placeholder="e.g. My First Blog Post"
          {...register("title", { required: "Title is required" })}
        />
        {errors.title && (
          <p className="text-xs text-destructive">{errors.title.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="blog-slug">Slug (auto-generated if empty)</Label>
        <Input
          id="blog-slug"
          placeholder="my-first-blog-post"
          {...register("slug")}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="blog-summary">Summary</Label>
        <Textarea
          id="blog-summary"
          placeholder="Short summary..."
          {...register("summary")}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="blog-content">Content *</Label>
        <Textarea
          id="blog-content"
          placeholder="Write your blog content..."
          rows={6}
          {...register("content", { required: "Content is required" })}
        />
        {errors.content && (
          <p className="text-xs text-destructive">{errors.content.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="blog-tags">Tags (comma separated)</Label>
        <Input
          id="blog-tags"
          placeholder="e.g. react, javascript, web"
          {...register("tagsString")}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor="blog-author">Author</Label>
          <Input id="blog-author" {...register("author")} />
        </div>
        <div className="space-y-1.5">
          <Label>Status</Label>
          <Select
            value={status}
            onValueChange={(v) => setValue("status", v as "draft" | "published")}
          >
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="published">Published</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="blog-cover">Cover Image URL</Label>
        <div className="flex gap-2">
          <Input id="blog-cover" placeholder="https://..." {...register("coverImage")} className="flex-1" />
          <CloudinaryUploadButton onUploadSuccess={(url) => setValue("coverImage", url)} />
        </div>
        {coverImage && (
          <div className="relative mt-2 rounded-md overflow-hidden border max-w-xs h-28 bg-muted/20">
            <img src={coverImage} alt="Cover preview" className="w-full h-full object-cover" />
          </div>
        )}
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full mt-2">
        {isSubmitting && <Loader2Icon className="size-4 mr-2 animate-spin" />}
        Save Blog
      </Button>
    </form>
  );
}
