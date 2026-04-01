"use client";

import { useState } from "react";
import { CalculatorDisplay } from "./CalculatorDisplay";
import { CalculatorButton } from "./CalculatorButton";
import { AIContextPanel } from "./AIContextPanel";
import { calculate, Operator } from "@/lib/calculator-logic";
import { Plus, Minus, X, Divide, Equal, RotateCcw, Delete } from "lucide-react";

export default function Calculator() {
  const [currentValue, setCurrentValue] = useState("0");
  const [prevValue, setPrevValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<Operator>(null);
  const [expression, setExpression] = useState("");
  const [resetOnNextInput, setResetOnNextInput] = useState(false);

  const handleDigit = (digit: string) => {
    if (resetOnNextInput) {
      setCurrentValue(digit);
      setResetOnNextInput(false);
    } else {
      setCurrentValue(prev => (prev === "0" ? digit : prev + digit));
    }
  };

  const handleDecimal = () => {
    if (resetOnNextInput) {
      setCurrentValue("0.");
      setResetOnNextInput(false);
    } else if (!currentValue.includes(".")) {
      setCurrentValue(prev => prev + ".");
    }
  };

  const handleOperator = (op: Operator) => {
    const current = parseFloat(currentValue);
    
    if (prevValue === null) {
      setPrevValue(current);
      setExpression(`${current} ${op}`);
    } else if (operator) {
      const result = calculate(prevValue, current, operator);
      setPrevValue(result);
      setExpression(`${result} ${op}`);
    }
    
    setOperator(op);
    setResetOnNextInput(true);
  };

  const handleEquals = () => {
    if (prevValue !== null && operator) {
      const current = parseFloat(currentValue);
      const result = calculate(prevValue, current, operator);
      setExpression(`${expression} ${current} =`);
      setCurrentValue(result.toString());
      setPrevValue(null);
      setOperator(null);
      setResetOnNextInput(true);
    }
  };

  const handleClear = () => {
    setCurrentValue("0");
    setPrevValue(null);
    setOperator(null);
    setExpression("");
    setResetOnNextInput(false);
  };

  const handleBackspace = () => {
    if (currentValue.length === 1) {
      setCurrentValue("0");
    } else {
      setCurrentValue(prev => prev.slice(0, -1));
    }
  };

  const handleSignToggle = () => {
    setCurrentValue(prev => (prev.startsWith("-") ? prev.slice(1) : "-" + prev));
  };

  const getConceptForAI = () => {
    if (operator === '+') return "Addition";
    if (operator === '-') return "Subtraction";
    if (operator === '*') return "Multiplication";
    if (operator === '/') return "Division";
    if (currentValue === "3.14159" || currentValue.includes("3.14")) return "Pi";
    if (parseFloat(currentValue) === 1.618) return "Golden Ratio";
    return operator ? `${operator} operator` : "arithmetic";
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-background rounded-[2.5rem] p-8 shadow-2xl border border-white/50 backdrop-blur-sm">
        <header className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-bold text-primary flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold">N</div>
            NextCalc
          </h1>
          <div className="flex gap-2">
             <button onClick={handleClear} className="p-2 hover:bg-muted rounded-full text-muted-foreground transition-colors" title="All Clear">
                <RotateCcw className="w-5 h-5" />
             </button>
          </div>
        </header>

        <CalculatorDisplay expression={expression} value={currentValue} />

        <div className="grid grid-cols-4 gap-4">
          <CalculatorButton 
            label="AC" 
            variant="accent" 
            onClick={handleClear} 
            className="text-primary font-bold"
          />
          <CalculatorButton 
            label={<Delete className="w-5 h-5" />} 
            variant="accent" 
            onClick={handleBackspace} 
          />
          <CalculatorButton 
            label="+/-" 
            variant="accent" 
            onClick={handleSignToggle} 
          />
          <CalculatorButton 
            label={<Divide className="w-5 h-5" />} 
            variant="secondary" 
            onClick={() => handleOperator('/')} 
          />

          <CalculatorButton label="7" onClick={() => handleDigit('7')} />
          <CalculatorButton label="8" onClick={() => handleDigit('8')} />
          <CalculatorButton label="9" onClick={() => handleDigit('9')} />
          <CalculatorButton 
            label={<X className="w-5 h-5" />} 
            variant="secondary" 
            onClick={() => handleOperator('*')} 
          />

          <CalculatorButton label="4" onClick={() => handleDigit('4')} />
          <CalculatorButton label="5" onClick={() => handleDigit('5')} />
          <CalculatorButton label="6" onClick={() => handleDigit('6')} />
          <CalculatorButton 
            label={<Minus className="w-5 h-5" />} 
            variant="secondary" 
            onClick={() => handleOperator('-')} 
          />

          <CalculatorButton label="1" onClick={() => handleDigit('1')} />
          <CalculatorButton label="2" onClick={() => handleDigit('2')} />
          <CalculatorButton label="3" onClick={() => handleDigit('3')} />
          <CalculatorButton 
            label={<Plus className="w-5 h-5" />} 
            variant="secondary" 
            onClick={() => handleOperator('+')} 
          />

          <CalculatorButton label="0" onClick={() => handleDigit('0')} className="col-span-1" />
          <CalculatorButton label="." onClick={handleDecimal} />
          <CalculatorButton 
            label={<Equal className="w-6 h-6" />} 
            variant="primary" 
            onClick={handleEquals} 
            className="col-span-2 shadow-primary/20"
          />
        </div>

        <AIContextPanel concept={getConceptForAI()} />
      </div>

      <footer className="mt-8 text-center text-xs text-muted-foreground">
        &copy; {new Date().getFullYear()} NextCalc • Modern Utility Tool
      </footer>
    </div>
  );
}
