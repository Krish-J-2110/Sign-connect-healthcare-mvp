'use client';

import type React from 'react';

type GestureCallback = (gesture: string, landmarks: any[]) => void;

export async function initializeMediaPipeHands(
  videoRef: React.RefObject<HTMLVideoElement>,
  canvasRef: React.RefObject<HTMLCanvasElement>,
  onGestureDetected: GestureCallback
) {
  if (!videoRef.current || !canvasRef.current) {
    console.error('[MediaPipe] Video or canvas ref not available');
    return null;
  }

  try {
    const [{ Hands }, { Camera }, drawingUtils] = await Promise.all([
      import('@mediapipe/hands'),
      import('@mediapipe/camera_utils'),
      import('@mediapipe/drawing_utils'),
    ]);

    const { drawConnectors, drawLandmarks } = drawingUtils;

    const videoElement = videoRef.current;
    const canvasElement = canvasRef.current;
    const ctx = canvasElement.getContext('2d');

    if (!ctx) {
      console.error('[MediaPipe] Canvas context not available');
      return null;
    }

    console.log('[MediaPipe] Initializing Hands...');

    const hands = new Hands({
      locateFile: (file: string) =>
        `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
    });

    hands.setOptions({
      maxNumHands: 2,
      modelComplexity: 1,
      minDetectionConfidence: 0.7,
      minTrackingConfidence: 0.7,
    });

    // --- Improved Gesture Classification ---
    const classifyGesture = (landmarks: any[]): string => {
      const tip = (i: number) => landmarks[i];
      const isFingerUp = (tipIdx: number, pipIdx: number) =>
        tip(tipIdx).y < tip(pipIdx).y;

      const isFingerDown = (tipIdx: number, pipIdx: number) =>
        tip(tipIdx).y > tip(pipIdx).y;

      const indexUp = isFingerUp(8, 6);
      const middleUp = isFingerUp(12, 10);
      const thumbUp = isFingerUp(4, 3);

      const indexDown = isFingerDown(8, 6);
      const middleDown = isFingerDown(12, 10);
      const thumbDown = isFingerDown(4, 3);

      if (indexUp && thumbDown) return 'I am experiencing pain';
      if (thumbUp && indexDown) return 'I feel good';
      if (middleUp && !indexUp) return 'I have a headache';
      if (indexDown && middleDown && thumbDown) return 'I need help';

      return 'Gesture detected';
    };

    hands.onResults((results: any) => {
      if (!results.image) return;

      canvasElement.width = videoElement.videoWidth;
      canvasElement.height = videoElement.videoHeight;

      ctx.save();
      ctx.clearRect(0, 0, canvasElement.width, canvasElement.height);
      ctx.drawImage(results.image, 0, 0, canvasElement.width, canvasElement.height);

      if (results.multiHandLandmarks?.length) {
        results.multiHandLandmarks.forEach((landmarks: any[]) => {
          drawConnectors(ctx, landmarks, Hands.HAND_CONNECTIONS, {
            color: '#00d4ff',
            lineWidth: 2,
          });

          drawLandmarks(ctx, landmarks, {
            color: '#00d4ff',
            radius: 4,
          });

          const gesture = classifyGesture(landmarks);
          onGestureDetected(gesture, landmarks);
        });
      }

      ctx.restore();
    });

    const camera = new Camera(videoElement, {
      onFrame: async () => {
        await hands.send({ image: videoElement });
      },
      width: 1280,
      height: 720,
    });

    console.log('[MediaPipe] Ready');

    return {
      start: () => {
        console.log('[MediaPipe] Starting detection...');
        camera.start();
      },
      stop: () => {
        console.log('[MediaPipe] Stopping detection...');
        camera.stop();
      },
      dispose: () => {
        camera.stop();
        hands.close();
        console.log('[MediaPipe] Cleaned up');
      },
      camera,
      hands,
    };
  } catch (error) {
    console.error('[MediaPipe] Initialization failed:', error);
    return null;
  }
}
