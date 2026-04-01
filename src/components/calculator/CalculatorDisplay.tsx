"use client";

import { formatValue } from "@/lib/calculator-logic";

interface CalculatorDisplayProps {
  expression: string;
  value: string;
}

export function CalculatorDisplay({ expression, value }: CalculatorDisplayProps) {
  return (
    <div className="flex flex-col items-end justify-end p-6 gap-2 bg-white/50 rounded-3xl mb-6 shadow-inner border border-white h-32 overflow-hidden">
      <div className="text-muted-foreground text-sm font-medium h-5 overflow-x-auto whitespace-nowrap calc-display-scroll w-full text-right">
        {expression}
      </div>
      <div className="text-4xl font-bold text-foreground tracking-tight overflow-x-auto whitespace-nowrap calc-display-scroll w-full text-right">
        {value === '0' ? '0' : value.includes('.') ? value : formatValue(value)}
      </div>
    </div>
  );
}
