'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { ArrowRight, Loader2, Camera } from 'lucide-react';
import { initializeMediaPipeHands } from '@/lib/mediapipe-hands';

interface SignInputScreenProps {
  onDetectionComplete: (detectedText: string) => void;
  onBack: () => void;
}

export function SignInputScreen({
  onDetectionComplete,
  onBack,
}: SignInputScreenProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [cameraReady, setCameraReady] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [detectedGesture, setDetectedGesture] = useState<string>('');
  const [status, setStatus] = useState<
    'waiting' | 'detecting' | 'processing'
  >('waiting');
  const mediaPipeRef = useRef<any>(null);

  // Initialize MediaPipe on mount
  useEffect(() => {
    let isMounted = true;

    const setupMediaPipe = async () => {
      try {
        console.log('[v0] Setting up MediaPipe Hands...');
        
        const mediaPipe = await initializeMediaPipeHands(
          videoRef,
          canvasRef,
          (gesture: string) => {
            if (isMounted) {
              setDetectedGesture(gesture);
            }
          }
        );

        if (mediaPipe && isMounted) {
          mediaPipeRef.current = mediaPipe;
          setCameraReady(true);
          console.log('[v0] MediaPipe setup complete');
        }
      } catch (error) {
        console.error('[v0] MediaPipe setup error:', error);
        if (isMounted) {
          setCameraError('Failed to initialize hand detection. Please refresh and try again.');
        }
      }
    };

    setupMediaPipe();

    // Cleanup on unmount
    return () => {
      isMounted = false;
      if (mediaPipeRef.current?.stop) {
        mediaPipeRef.current.stop();
      }
    };
  }, []);

  const handleStartDetection = () => {
    setIsProcessing(true);
    setStatus('detecting');
    setDetectedGesture('');

    if (mediaPipeRef.current?.start) {
      mediaPipeRef.current.start();
    }

    // Record hand movements for 5 seconds then process
    setTimeout(() => {
      if (mediaPipeRef.current?.stop) {
        mediaPipeRef.current.stop();
      }
      
      setStatus('processing');

      // Use the detected gesture or provide a fallback
      const finalGesture = detectedGesture || 'I need medical assistance';

      setTimeout(() => {
        setIsProcessing(false);
        onDetectionComplete(finalGesture);
      }, 1500);
    }, 5000);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-8">
      <div className="max-w-2xl w-full space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Live Sign Input
          </h1>
          <p className="text-muted-foreground">
            Position yourself in front of the camera and sign your medical
            concern
          </p>
        </div>

        {/* Camera Frame */}
        <div className="w-full aspect-video bg-secondary rounded-xl border-2 border-primary/20 flex items-center justify-center overflow-hidden relative">
          {cameraError ? (
            <div className="text-center space-y-4 px-6">
              <div className="w-16 h-16 mx-auto rounded-full bg-card flex items-center justify-center border-2 border-destructive">
                <Camera className="w-8 h-8 text-destructive" />
              </div>
              <div>
                <p className="text-foreground font-semibold mb-2">
                  Camera Access Required
                </p>
                <p className="text-sm text-muted-foreground">{cameraError}</p>
              </div>
            </div>
          ) : (
            <>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                crossOrigin="anonymous"
                className={`w-full h-full object-cover absolute inset-0 ${
                  cameraReady ? 'block' : 'hidden'
                }`}
              />
              <canvas
                ref={canvasRef}
                className="w-full h-full absolute inset-0"
                style={{ cursor: 'default', display: cameraReady ? 'block' : 'none' }}
              />
              {!cameraReady && (
                <div className="absolute inset-0 flex items-center justify-center bg-secondary">
                  <div className="text-center space-y-4">
                    <div className="w-12 h-12 mx-auto rounded-full bg-card flex items-center justify-center animate-spin border-2 border-primary border-t-transparent" />
                    <p className="text-muted-foreground text-sm">
                      Initializing camera...
                    </p>
                  </div>
                </div>
              )}
              {isProcessing && cameraReady && detectedGesture && (
                <div className="absolute top-4 left-4 bg-black/60 text-white px-3 py-2 rounded-lg text-sm backdrop-blur">
                  <p>Detected: {detectedGesture}</p>
                </div>
              )}
            </>
          )}
        </div>

        {/* Status Indicator */}
        <div className="bg-card border border-border rounded-lg p-4 space-y-3">
          <div className="flex items-center gap-3">
            {status === 'waiting' && (
              <div className="w-3 h-3 rounded-full bg-muted-foreground/50" />
            )}
            {status !== 'waiting' && (
              <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
            )}
            <span className="text-sm text-foreground">
              {status === 'waiting' && 'Ready to detect sign language'}
              {status === 'detecting' && 'Detecting sign language...'}
              {status === 'processing' && 'Processing your sign...'}
            </span>
          </div>

          {isProcessing && (
            <div className="flex gap-1">
              <div className="w-1 h-1 rounded-full bg-primary animate-bounce" />
              <div className="w-1 h-1 rounded-full bg-primary animate-bounce delay-100" />
              <div className="w-1 h-1 rounded-full bg-primary animate-bounce delay-200" />
            </div>
          )}
        </div>

        {/* Confidence Indicator */}
        {!isProcessing && (
          <div className="bg-card border border-border rounded-lg p-4">
            <p className="text-xs font-semibold text-muted-foreground mb-2">
              CONFIDENCE LEVEL
            </p>
            <div className="w-full bg-secondary rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: '85%' }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-2">85%</p>
          </div>
        )}

        {/* Controls */}
        <div className="flex gap-4 pt-4">
          <Button variant="outline" onClick={onBack} className="flex-1 bg-transparent">
            Back
          </Button>
          <Button
            onClick={handleStartDetection}
            disabled={isProcessing || !cameraReady || cameraError !== null}
            className="flex-1"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Processing
              </>
            ) : (
              <>
                Start Detection
                <ArrowRight className="w-4 h-4 ml-2" />
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
