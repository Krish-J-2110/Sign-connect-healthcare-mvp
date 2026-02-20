'use client';

import { Button } from './ui/button';
import { RotateCcw, Volume2 } from 'lucide-react';

interface AvatarResponseScreenProps {
  detectedText: string;
  onNewConsultation: () => void;
}

export function AvatarResponseScreen({
  detectedText,
  onNewConsultation,
}: AvatarResponseScreenProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-8">
      <div className="max-w-2xl w-full space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Doctor Response
          </h1>
          <p className="text-muted-foreground">
            Response delivered through sign language avatar
          </p>
        </div>

        {/* Avatar Section */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <p className="text-sm font-semibold text-muted-foreground uppercase">
              Sign Language Response Avatar
            </p>
          </div>

          {/* Avatar Container */}
          <div className="bg-gradient-to-b from-secondary to-card border-2 border-primary/20 rounded-xl overflow-hidden aspect-square flex items-center justify-center">
            {/* Avatar Illustration */}
            <div className="text-center space-y-4 w-full h-full flex flex-col items-center justify-center p-8">
              {/* Simple Silhouette Avatar */}
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-primary/10 border-3 border-primary/30 flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-16 h-16 text-primary/60"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </div>

                {/* Animation Indicator */}
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-primary animate-bounce" />
                  <div className="w-2 h-2 rounded-full bg-primary animate-bounce delay-100" />
                  <div className="w-2 h-2 rounded-full bg-primary animate-bounce delay-200" />
                </div>
              </div>

              <p className="text-sm text-muted-foreground font-medium">
                Doctor Avatar
              </p>
              <p className="text-xs text-muted-foreground">
                Signing your personalized response
              </p>
            </div>
          </div>

          <p className="text-xs text-muted-foreground text-center">
            The avatar represents an animated sign-language response delivery.
            In a full implementation, this would be a 3D avatar with trained
            sign language animations.
          </p>
        </div>

        {/* Doctor's Text Response */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <p className="text-sm font-semibold text-muted-foreground uppercase">
              Doctor's Response (Text)
            </p>
          </div>

          {/* Response Bubble */}
          <div className="bg-card border border-border rounded-lg p-6 space-y-4">
            <p className="text-foreground leading-relaxed">
              Thank you for sharing your concern about chest pain. This is
              important and I want to understand more details. Can you describe
              when the pain started, its severity on a scale of 1-10, and
              whether it comes and goes or is constant?
            </p>

            <div className="flex items-center gap-2 pt-4 border-t border-border">
              <Volume2 className="w-4 h-4 text-primary" />
              <span className="text-xs text-muted-foreground">
                Playing as sign language animation
              </span>
            </div>
          </div>
        </div>

        {/* Patient's Original Concern */}
        <div className="bg-secondary border border-border rounded-lg p-4 space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase">
            Your Original Sign Language
          </p>
          <p className="text-foreground italic">
            &ldquo;{detectedText}&rdquo;
          </p>
        </div>

        {/* Accessibility Note */}
        <div className="bg-card border border-primary/20 rounded-lg p-4">
          <p className="text-xs text-muted-foreground leading-relaxed">
            This screen demonstrates the complete communication loop: patient
            signs → AI interprets → doctor responds → avatar signs back. This
            creates a fully accessible telemedicine experience for
            hearing-impaired and speech-impaired patients.
          </p>
        </div>

        {/* Controls */}
        <div className="flex gap-4 pt-4">
          <Button
            variant="outline"
            onClick={onNewConsultation}
            className="flex-1 bg-transparent"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            New Consultation
          </Button>
          <Button onClick={onNewConsultation} className="flex-1">
            End Session
          </Button>
        </div>
      </div>
    </div>
  );
}
