"use client";

import { cn } from "@/lib/utils";
import React from "react";

interface CalculatorButtonProps {
  label: React.ReactNode;
  onClick: () => void;
  variant?: "default" | "primary" | "secondary" | "accent" | "ghost";
  className?: string;
}

export function CalculatorButton({
  label,
  onClick,
  variant = "default",
  className,
}: CalculatorButtonProps) {
  const baseStyles = "relative flex items-center justify-center text-lg font-medium h-16 w-full rounded-2xl transition-all active:scale-95 shadow-sm active:shadow-inner border";
  
  const variants = {
    default: "bg-white hover:bg-muted text-foreground border-border",
    primary: "bg-primary hover:bg-primary/90 text-primary-foreground border-primary",
    secondary: "bg-secondary hover:bg-secondary/90 text-secondary-foreground border-secondary/50",
    accent: "bg-accent/20 hover:bg-accent/30 text-accent-foreground border-accent/20",
    ghost: "bg-transparent hover:bg-muted text-muted-foreground border-transparent",
  };

  return (
    <button
      onClick={onClick}
      className={cn(baseStyles, variants[variant], className)}
    >
      {label}
    </button>
  );
}
