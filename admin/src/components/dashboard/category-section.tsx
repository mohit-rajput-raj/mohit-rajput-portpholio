"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import {
  PlusIcon,
  Trash2Icon,
  GripVerticalIcon,
  PencilIcon,
} from "lucide-react";

interface CategorySectionProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  items: React.ReactNode[];
  isLoading?: boolean;
  sheetContent: React.ReactNode;
  accentColor?: string;
  sheetOpen?: boolean;
  onSheetOpenChange?: (open: boolean) => void;
  onAddClick?: () => void;
  sheetTitle?: string;
}

export function CategorySection({
  title,
  description,
  icon,
  items,
  isLoading = false,
  sheetContent,
  accentColor = "hsl(var(--primary))",
  sheetOpen: controlledSheetOpen,
  onSheetOpenChange: controlledOnSheetOpenChange,
  onAddClick,
  sheetTitle,
}: CategorySectionProps) {
  const [internalSheetOpen, setInternalSheetOpen] = useState(false);

  const isControlled = controlledSheetOpen !== undefined;
  const sheetOpen = isControlled ? controlledSheetOpen : internalSheetOpen;
  const setSheetOpen = isControlled && controlledOnSheetOpenChange ? controlledOnSheetOpenChange : setInternalSheetOpen;

  const handleAddClick = () => {
    if (onAddClick) onAddClick();
    setSheetOpen(true);
  };

  return (
    <section className="group/section relative">
      {/* Header */}
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2.5">
          <div
            className="flex items-center justify-center size-8 rounded-lg text-primary-foreground"
            style={{ backgroundColor: accentColor }}
          >
            {icon}
          </div>
          <div>
            <h2 className="text-sm font-semibold tracking-tight">{title}</h2>
            <p className="text-xs text-muted-foreground">{description}</p>
          </div>
        </div>
        <Button
          size="sm"
          variant="outline"
          className="gap-1.5 text-xs h-7 rounded-lg border-dashed hover:border-solid hover:bg-primary hover:text-primary-foreground transition-all"
          onClick={handleAddClick}
        >
          <PlusIcon className="size-3.5" />
          Add
        </Button>
      </div>

      {/* Horizontal scroll */}
      <ScrollArea className="w-full">
        <div className="flex gap-3 pb-3 px-1">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-28 w-56 shrink-0 rounded-xl" />
            ))
          ) : items.length === 0 ? (
            <button
              onClick={handleAddClick}
              className="flex items-center justify-center w-56 h-28 shrink-0 rounded-xl border-2 border-dashed border-muted-foreground/20 text-muted-foreground text-xs hover:border-primary/40 hover:text-primary transition-colors cursor-pointer"
            >
              <PlusIcon className="size-4 mr-1.5" />
              Add your first {title.toLowerCase().replace(/s$/, "")}
            </button>
          ) : (
            items
          )}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>

      {/* Sheet form */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent className="overflow-y-auto">
          <SheetHeader>
            <SheetTitle>{sheetTitle || `Add ${title}`}</SheetTitle>
            <SheetDescription>{description}</SheetDescription>
          </SheetHeader>
          <div className="px-4 pb-6">{sheetContent}</div>
        </SheetContent>
      </Sheet>
    </section>
  );
}

// Reusable item card for each horizontal row
interface ItemCardProps {
  children: React.ReactNode;
  onDelete?: () => void;
  onEdit?: () => void;
  className?: string;
}

export function ItemCard({ children, onDelete, onEdit, className }: ItemCardProps) {
  return (
    <div
      className={`group relative flex flex-col justify-between w-64 shrink-0 rounded-xl border bg-card p-3.5 ring-1 ring-foreground/5 hover:ring-foreground/10 transition-all hover:shadow-sm ${className ?? ""}`}
    >
      {children}
      <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        {onEdit && (
          <button
            onClick={onEdit}
            className="p-1 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground"
          >
            <PencilIcon className="size-3.5" />
          </button>
        )}
        {onDelete && (
          <button
            onClick={() => {
              if (window.confirm("Are you sure you want to delete this item?")) {
                onDelete();
              }
            }}
            className="p-1 rounded-md hover:bg-destructive/10 text-muted-foreground hover:text-destructive"
          >
            <Trash2Icon className="size-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
