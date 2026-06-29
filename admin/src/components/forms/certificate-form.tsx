"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Loader2Icon } from "lucide-react";
import CloudinaryUploadButton from "@/components/ui/CloudnaryButton";
import type { Certificate, CertificateInput } from "@/lib/api";

interface Props {
  initialData?: Certificate;
  onSubmit: (data: CertificateInput) => Promise<void>;
}

function formatDateForInput(d?: string) {
  if (!d) return "";
  return d.split("T")[0];
}

export function CertificateForm({ initialData, onSubmit }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CertificateInput>({
    defaultValues: initialData
      ? {
          ...initialData,
          issueDate: formatDateForInput(initialData.issueDate),
          expirationDate: formatDateForInput(initialData.expirationDate),
        }
      : {},
  });

  const image = watch("image");

  useEffect(() => {
    if (initialData) {
      reset({
        ...initialData,
        issueDate: formatDateForInput(initialData.issueDate),
        expirationDate: formatDateForInput(initialData.expirationDate),
      });
    } else {
      reset({});
    }
  }, [initialData, reset]);

  const handleFormSubmit = async (data: CertificateInput) => {
    await onSubmit(data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="flex flex-col gap-4">
      <div className="space-y-1.5">
        <Label htmlFor="cert-title">Title *</Label>
        <Input
          id="cert-title"
          placeholder="e.g. AWS Solutions Architect"
          {...register("title", { required: "Title is required" })}
        />
        {errors.title && (
          <p className="text-xs text-destructive">{errors.title.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="cert-issuer">Issuer *</Label>
        <Input
          id="cert-issuer"
          placeholder="e.g. Amazon Web Services"
          {...register("issuer", { required: "Issuer is required" })}
        />
        {errors.issuer && (
          <p className="text-xs text-destructive">{errors.issuer.message}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor="cert-issue-date">Issue Date</Label>
          <Input id="cert-issue-date" type="date" {...register("issueDate")} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="cert-exp-date">Expiration Date</Label>
          <Input id="cert-exp-date" type="date" {...register("expirationDate")} />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="cert-cred-id">Credential ID</Label>
        <Input id="cert-cred-id" placeholder="e.g. ABC123" {...register("credentialId")} />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="cert-cred-url">Credential URL</Label>
        <Input id="cert-cred-url" placeholder="https://..." {...register("credentialUrl")} />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="cert-desc">Description</Label>
        <Textarea id="cert-desc" placeholder="Brief description..." {...register("description")} />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="cert-image">Image URL</Label>
        <div className="flex gap-2">
          <Input id="cert-image" placeholder="https://..." {...register("image")} className="flex-1" />
          <CloudinaryUploadButton onUploadSuccess={(url) => setValue("image", url)} />
        </div>
        {image && (
          <div className="relative mt-2 rounded-md overflow-hidden border max-w-xs h-28 bg-muted/20">
            <img src={image} alt="Certificate preview" className="w-full h-full object-cover" />
          </div>
        )}
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full mt-2">
        {isSubmitting && <Loader2Icon className="size-4 mr-2 animate-spin" />}
        Save Certificate
      </Button>
    </form>
  );
}
