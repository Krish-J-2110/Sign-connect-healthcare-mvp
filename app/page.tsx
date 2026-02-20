'use client';

import { useState } from 'react';
import { HomeScreen } from '@/components/home-screen';
import { SignInputScreen } from '@/components/sign-input-screen';
import { AIInterpretationScreen } from '@/components/ai-interpretation-screen';
import { AvatarResponseScreen } from '@/components/avatar-response-screen';

type Screen = 'home' | 'sign-input' | 'ai-interpretation' | 'avatar-response';

export default function Page() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [detectedText, setDetectedText] = useState('');

  const handleStartConsultation = () => {
    setCurrentScreen('sign-input');
  };

  const handleDetectionComplete = (text: string) => {
    setDetectedText(text);
    setCurrentScreen('ai-interpretation');
  };

  const handleContinueToResponse = () => {
    setCurrentScreen('avatar-response');
  };

  const handleNewConsultation = () => {
    setDetectedText('');
    setCurrentScreen('home');
  };

  const handleBack = () => {
    if (currentScreen === 'sign-input') {
      setCurrentScreen('home');
    } else if (currentScreen === 'ai-interpretation') {
      setCurrentScreen('sign-input');
    }
  };

  return (
    <main className="w-full">
      {currentScreen === 'home' && (
        <HomeScreen onStartConsultation={handleStartConsultation} />
      )}
      {currentScreen === 'sign-input' && (
        <SignInputScreen
          onDetectionComplete={handleDetectionComplete}
          onBack={handleBack}
        />
      )}
      {currentScreen === 'ai-interpretation' && (
        <AIInterpretationScreen
          detectedText={detectedText}
          onContinue={handleContinueToResponse}
          onBack={handleBack}
        />
      )}
      {currentScreen === 'avatar-response' && (
        <AvatarResponseScreen
          detectedText={detectedText}
          onNewConsultation={handleNewConsultation}
        />
      )}
    </main>
  );
}
