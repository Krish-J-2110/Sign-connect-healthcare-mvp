'use client';

import { Button } from './ui/button';

interface HomeScreenProps {
  onStartConsultation: () => void;
}

export function HomeScreen({ onStartConsultation }: HomeScreenProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
      {/* Main Hero Section */}
      <div className="max-w-2xl text-center space-y-8">
        {/* Logo / Brand */}
        <div className="space-y-2">
          <div className="inline-block px-6 py-2 rounded-full bg-secondary text-primary text-sm font-semibold">
            SignConnect
          </div>
        </div>

        {/* Headline */}
        <div className="space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground text-balance">
            Bridge the Communication Gap
          </h1>
          <p className="text-xl text-muted-foreground text-balance">
            Healthcare communication in sign language powered by AI
          </p>
        </div>

        {/* Primary CTA */}
        <div className="pt-8">
          <Button
            size="lg"
            onClick={onStartConsultation}
            className="px-8 py-6 text-lg rounded-full"
          >
            Start Consultation
          </Button>
        </div>

        {/* Trust/Accessibility Message */}
        <div className="pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            Accessibility is not a feature, it's a requirement
          </p>
        </div>
      </div>
    </div>
  );
}
