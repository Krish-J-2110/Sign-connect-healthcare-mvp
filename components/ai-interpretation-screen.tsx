'use client';

import { Button } from './ui/button';
import { ArrowRight, Zap } from 'lucide-react';

interface AIInterpretationScreenProps {
  detectedText: string;
  onContinue: () => void;
  onBack: () => void;
}

export function AIInterpretationScreen({
  detectedText,
  onContinue,
  onBack,
}: AIInterpretationScreenProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-8">
      <div className="max-w-2xl w-full space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">
            AI Interpretation
          </h1>
          <p className="text-muted-foreground">
            SignConnect uses medical context AI to understand your concern
          </p>
        </div>

        {/* Detected Text Card */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <p className="text-sm font-semibold text-muted-foreground uppercase">
              Detected Sign Text
            </p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <p className="text-xl text-foreground italic">
              &ldquo;{detectedText}&rdquo;
            </p>
          </div>

          <p className="text-xs text-muted-foreground text-right">
            Confidence: 85%
          </p>
        </div>

        {/* AI Processing Indicator */}
        <div className="flex items-center gap-3 py-6 border-y border-border">
          <div className="flex-1 h-px bg-border" />
          <div className="flex items-center gap-2 text-primary">
            <Zap className="w-4 h-4" />
            <span className="text-sm font-semibold">AI Processing</span>
            <Zap className="w-4 h-4" />
          </div>
          <div className="flex-1 h-px bg-border" />
        </div>

        {/* Medical Context Card */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <p className="text-sm font-semibold text-muted-foreground uppercase">
              Medical Context Interpretation
            </p>
          </div>

          <div className="bg-secondary border border-primary/20 rounded-lg p-6 space-y-4">
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <span className="inline-block w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold">
                  ✓
                </span>
                Identified Symptom
              </h3>
              <p className="text-foreground ml-8">Chest pain / Discomfort</p>
            </div>

            <div className="h-px bg-border" />

            <div className="space-y-2">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <span className="inline-block w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold">
                  ⚠️
                </span>
                Possible Medical Context
              </h3>
              <p className="text-foreground ml-8">
                Cardiovascular discomfort / Musculoskeletal pain
              </p>
            </div>

            <div className="h-px bg-border" />

            <div className="space-y-2">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <span className="inline-block w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold">
                  →
                </span>
                Recommendation
              </h3>
              <p className="text-foreground ml-8">
                Doctor will assess severity and determine next steps
              </p>
            </div>
          </div>
        </div>

        {/* Process Explanation */}
        <div className="bg-card border border-border rounded-lg p-4">
          <p className="text-xs text-muted-foreground leading-relaxed">
            This AI interpretation helps your doctor understand your concern
            clearly. It does not replace medical diagnosis. Your doctor will
            provide personalized medical advice based on this information.
          </p>
        </div>

        {/* Controls */}
        <div className="flex gap-4 pt-4">
          <Button variant="outline" onClick={onBack} className="flex-1 bg-transparent">
            Back
          </Button>
          <Button onClick={onContinue} className="flex-1">
            Continue to Response
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
