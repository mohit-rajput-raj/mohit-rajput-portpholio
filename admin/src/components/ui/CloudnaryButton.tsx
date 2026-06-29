"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { UploadCloudIcon, Loader2Icon } from "lucide-react";
import { toast } from "sonner";

interface CloudinaryUploadButtonProps {
  onUploadSuccess: (url: string) => void;
  className?: string;
}

export default function CloudinaryUploadButton({
  onUploadSuccess,
  className,
}: CloudinaryUploadButtonProps) {
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");

      toast.success("File uploaded successfully!");
      onUploadSuccess(data.url);
    } catch (error: any) {
      toast.error(error.message || "Failed to upload file");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  return (
    <>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleUpload}
        className="hidden"
        accept="image/*,application/pdf"
      />
      <Button
        type="button"
        variant="outline"
        className={`gap-2 ${className || ""}`}
        disabled={isUploading}
        onClick={() => fileInputRef.current?.click()}
      >
        {isUploading ? (
          <Loader2Icon className="size-4 animate-spin" />
        ) : (
          <UploadCloudIcon className="size-4" />
        )}
        {isUploading ? "Uploading..." : "Upload File"}
      </Button>
    </>
  );
}
