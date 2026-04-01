"use client";

import { useState, useEffect } from "react";
import { mathConceptContext } from "@/ai/flows/math-concept-context";
import { Sparkles, History, Loader2, X } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface AIContextPanelProps {
  concept: string;
}

export function AIContextPanel({ concept }: AIContextPanelProps) {
  const [loading, setLoading] = useState(false);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [error, setError] = useState<boolean>(false);

  const fetchContext = async () => {
    if (!concept) return;
    setLoading(true);
    setError(false);
    try {
      const result = await mathConceptContext({ concept });
      setExplanation(result.explanation);
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  if (!concept && !explanation) return null;

  return (
    <Card className="mt-8 border-none bg-accent/10 shadow-none overflow-hidden rounded-3xl">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-primary font-semibold">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm uppercase tracking-wider">Concept Insight</span>
          </div>
          {explanation && (
            <Button variant="ghost" size="sm" onClick={() => setExplanation(null)} className="h-6 w-6 p-0 rounded-full">
              <X className="w-3 h-3" />
            </Button>
          )}
        </div>

        {!explanation ? (
          <div className="flex flex-col items-center text-center gap-4 py-2">
            <p className="text-sm text-muted-foreground max-w-[280px]">
              Curious about the math behind your current calculation?
            </p>
            <Button 
              onClick={fetchContext} 
              disabled={loading}
              className="rounded-full bg-primary text-primary-foreground px-6"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              ) : (
                <History className="w-4 h-4 mr-2" />
              )}
              {loading ? 'Consulting AI...' : `Learn about "${concept}"`}
            </Button>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            <h4 className="font-bold text-lg mb-2 text-foreground">
              {concept.charAt(0).toUpperCase() + concept.slice(1)}
            </h4>
            <p className="text-sm leading-relaxed text-muted-foreground italic">
              {explanation}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
