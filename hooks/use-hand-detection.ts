'use client';

import { useEffect, useRef, useCallback } from 'react';

interface Hand {
  landmarks: Array<{ x: number; y: number; z: number }>;
  handedness: string;
}

let handDetector: any = null;
let isInitializing = false;

const loadMediaPipeFromCDN = async () => {
  if (handDetector || isInitializing) return;

  isInitializing = true;

  try {
    console.log('[v0] Loading MediaPipe Hands from CDN...');

    // Check if already loaded
    if (window.Hands) {
      console.log('[v0] MediaPipe Hands already loaded');
      handDetector = new window.Hands({
        locateFile: (file: string) => {
          return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
        },
      });
      return;
    }

    // Load the scripts
    const loadScript = (src: string) => {
      return new Promise<void>((resolve, reject) => {
        const script = document.createElement('script');
        script.src = src;
        script.async = true;
        script.onload = () => resolve();
        script.onerror = reject;
        document.head.appendChild(script);
      });
    };

    // Load required MediaPipe scripts
    await loadScript(
      'https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils/camera_utils.js'
    );
    await loadScript(
      'https://cdn.jsdelivr.net/npm/@mediapipe/drawing_utils/drawing_utils.js'
    );
    await loadScript(
      'https://cdn.jsdelivr.net/npm/@mediapipe/hands/hands.js'
    );

    // Wait for Hands to be available
    let attempts = 0;
    while (!window.Hands && attempts < 20) {
      await new Promise((resolve) => setTimeout(resolve, 100));
      attempts++;
    }

    if (!window.Hands) {
      throw new Error('MediaPipe Hands failed to load');
    }

    handDetector = new window.Hands({
      locateFile: (file: string) => {
        return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
      },
    });

    console.log('[v0] MediaPipe Hands loaded successfully');
  } catch (error) {
    console.error('[v0] Failed to load MediaPipe:', error);
    isInitializing = false;
    handDetector = null;
  }
};

export function useHandDetection(
  videoRef: React.RefObject<HTMLVideoElement>,
  canvasRef: React.RefObject<HTMLCanvasElement>,
  onHandsDetected: (hands: Hand[]) => void
) {
  const animationFrameRef = useRef<number>();
  const isRunningRef = useRef(false);

  const drawHandLandmarks = useCallback((results: any) => {
    if (!canvasRef.current || !videoRef.current) return;

    const canvas = canvasRef.current;
    const video = videoRef.current;
    const ctx = canvas.getContext('2d');

    if (!ctx) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (results.multiHandLandmarks) {
      results.multiHandLandmarks.forEach((landmarks: any) => {
        // Draw connections
        const connections = [
          [0, 1], [1, 2], [2, 3], [3, 4], // Thumb
          [0, 5], [5, 6], [6, 7], [7, 8], // Index
          [0, 9], [9, 10], [10, 11], [11, 12], // Middle
          [0, 13], [13, 14], [14, 15], [15, 16], // Ring
          [0, 17], [17, 18], [18, 19], [19, 20], // Pinky
          [5, 9], [9, 13], [13, 17], // Palm
        ];

        ctx.strokeStyle = '#00d4ff';
        ctx.lineWidth = 2;

        connections.forEach(([start, end]) => {
          const startLm = landmarks[start];
          const endLm = landmarks[end];

          ctx.beginPath();
          ctx.moveTo(startLm.x * canvas.width, startLm.y * canvas.height);
          ctx.lineTo(endLm.x * canvas.width, endLm.y * canvas.height);
          ctx.stroke();
        });

        // Draw landmarks
        ctx.fillStyle = '#00d4ff';
        landmarks.forEach((landmark: any) => {
          ctx.beginPath();
          ctx.arc(
            landmark.x * canvas.width,
            landmark.y * canvas.height,
            5,
            0,
            2 * Math.PI
          );
          ctx.fill();
        });
      });
    }
  }, []);

  const detectFrame = useCallback(async () => {
    if (
      !videoRef.current ||
      !handDetector ||
      !isRunningRef.current
    ) {
      if (isRunningRef.current) {
        animationFrameRef.current = requestAnimationFrame(detectFrame);
      }
      return;
    }

    try {
      await handDetector.send({ image: videoRef.current });
      
      if (isRunningRef.current) {
        animationFrameRef.current = requestAnimationFrame(detectFrame);
      }
    } catch (error) {
      console.error('[v0] Detection error:', error);
      if (isRunningRef.current) {
        animationFrameRef.current = requestAnimationFrame(detectFrame);
      }
    }
  }, []);

  useEffect(() => {
    // Initialize MediaPipe on component mount
    loadMediaPipeFromCDN();

    // Set up hand detection callback
    if (handDetector) {
      handDetector.onResults((results: any) => {
        drawHandLandmarks(results);

        // Convert results to Hand format
        const hands: Hand[] = [];
        if (results.multiHandLandmarks) {
          results.multiHandLandmarks.forEach((landmarks: any, idx: number) => {
            hands.push({
              landmarks: landmarks.map((lm: any) => ({
                x: lm.x,
                y: lm.y,
                z: lm.z,
              })),
              handedness: results.multiHandedness?.[idx]?.label || 'Unknown',
            });
          });
        }
        onHandsDetected(hands);
      });
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [drawHandLandmarks, onHandsDetected]);

  const startDetection = useCallback(() => {
    isRunningRef.current = true;
    console.log('[v0] Starting hand detection');
    
    if (handDetector) {
      handDetector.setOptions({
        maxNumHands: 2,
        modelComplexity: 1,
        minDetectionConfidence: 0.5,
        minTrackingConfidence: 0.5,
      });
      detectFrame();
    }
  }, [detectFrame]);

  const stopDetection = useCallback(() => {
    isRunningRef.current = false;
    console.log('[v0] Stopping hand detection');
    
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
  }, []);

  return { startDetection, stopDetection };
}

declare global {
  interface Window {
    Hands: any;
    Camera: any;
    drawingUtils: any;
  }
}
