
import React, { useState, useEffect, useCallback } from 'react';
import Card from '../common/Card';
import Button from '../common/Button';
import { PlayIcon, PauseIcon, StopIcon } from '@heroicons/react/24/solid';

const TextToSpeech: React.FC = () => {
  const [text, setText] = useState(
    'Hello from CreatorFlow AI! Paste your script here to generate a voiceover. You can choose from various voices and adjust the pitch and speed to match your content\'s style.'
  );
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<string | undefined>(undefined);
  const [pitch, setPitch] = useState(1);
  const [rate, setRate] = useState(1);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  
  const synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
  
  const populateVoiceList = useCallback(() => {
    if (synth) {
      const availableVoices = synth.getVoices();
      setVoices(availableVoices);
      if (availableVoices.length > 0 && !selectedVoice) {
        const defaultVoice = availableVoices.find(voice => voice.default) || availableVoices[0];
        setSelectedVoice(defaultVoice.name);
      }
    }
  }, [synth, selectedVoice]);

  useEffect(() => {
    if (synth) {
        populateVoiceList();
        if (synth.onvoiceschanged !== undefined) {
            synth.onvoiceschanged = populateVoiceList;
        }
    }
    
    return () => {
      if (synth && synth.speaking) {
        synth.cancel();
      }
    };
  }, [synth, populateVoiceList]);

  const handlePlay = () => {
    if (!synth || !text) return;

    if (isPaused) {
      synth.resume();
      setIsPaused(false);
      setIsSpeaking(true);
      return;
    }

    if (synth.speaking) {
        synth.cancel();
    }

    const utterance = new SpeechSynthesisUtterance(text);
    const voice = voices.find(v => v.name === selectedVoice);
    if (voice) {
      utterance.voice = voice;
    }
    utterance.pitch = pitch;
    utterance.rate = rate;

    utterance.onstart = () => {
      setIsSpeaking(true);
      setIsPaused(false);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };

    utterance.onpause = () => {
      setIsSpeaking(false);
      setIsPaused(true);
    };

    utterance.onresume = () => {
      setIsSpeaking(true);
      setIsPaused(false);
    };
    
    utterance.onerror = (e) => {
      // The 'interrupted' error is expected when we cancel speech to start a new one.
      // We don't need to log it as a critical error.
      if (e.error !== 'interrupted') {
        console.error('Speech synthesis error:', e.error);
      }
      setIsSpeaking(false);
      setIsPaused(false);
    };

    synth.speak(utterance);
  };

  const handlePause = () => {
    if (synth && isSpeaking) {
      synth.pause();
    }
  };

  const handleStop = () => {
    if (synth) {
      synth.cancel();
      setIsSpeaking(false);
      setIsPaused(false);
    }
  };

  const RangeSlider = ({ label, value, onChange, min, max, step }: { label: string, value: number, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, min: number, max: number, step: number }) => (
    <div>
        <div className="flex justify-between items-center">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>
            <span className="text-sm text-gray-500 dark:text-gray-400 font-mono">{value.toFixed(1)}</span>
        </div>
        <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={onChange}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
        />
    </div>
  );

  return (
    <div className="space-y-6">
      <Card>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">AI Voiceover Generator</h2>
        <p className="text-gray-600 dark:text-gray-400">
            Create voiceovers from text using realistic voices from your browser.
        </p>
      </Card>
      <div className="lg:grid lg:grid-cols-3 lg:gap-6">
        <div className="lg:col-span-2 space-y-6">
            <Card className="h-full">
                <label htmlFor="tts-text" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Your Script
                </label>
                <textarea
                    id="tts-text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    rows={15}
                    className="block w-full rounded-lg border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder-slate-400"
                    placeholder="Enter text to generate audio..."
                />
            </Card>
        </div>
        <div className="lg:col-span-1 space-y-6 mt-6 lg:mt-0">
            <Card>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Voice Settings</h3>
                <div className="space-y-4">
                    <div>
                        <label htmlFor="voice-select" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Voice</label>
                        <select
                            id="voice-select"
                            value={selectedVoice}
                            onChange={(e) => setSelectedVoice(e.target.value)}
                            className="mt-1 block w-full rounded-lg border-slate-300 bg-slate-50 py-2 pl-3 pr-10 text-base focus:outline-none focus:ring-2 focus:ring-primary-500 sm:text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                            disabled={voices.length === 0}
                        >
                            {voices.length > 0 ? (
                                voices.map((voice) => (
                                    <option key={voice.name} value={voice.name}>
                                        {voice.name} ({voice.lang})
                                    </option>
                                ))
                            ) : (
                                <option>Loading voices...</option>
                            )}
                        </select>
                    </div>
                    <RangeSlider label="Pitch" value={pitch} onChange={(e) => setPitch(parseFloat(e.target.value))} min={0.1} max={2} step={0.1} />
                    <RangeSlider label="Speed" value={rate} onChange={(e) => setRate(parseFloat(e.target.value))} min={0.5} max={2} step={0.1} />
                </div>
            </Card>
            <Card>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Controls</h3>
                <div className="flex items-center justify-center space-x-4">
                    <Button onClick={isSpeaking ? handlePause : handlePlay} disabled={!text || voices.length === 0} className="w-full">
                      {isSpeaking ? (
                        <>
                          <PauseIcon className="w-5 h-5 mr-2" /> Pause
                        </>
                      ) : (
                        <>
                          <PlayIcon className="w-5 h-5 mr-2" /> {isPaused ? 'Resume' : 'Play'}
                        </>
                      )}
                    </Button>
                    <Button variant="secondary" onClick={handleStop} disabled={!isSpeaking && !isPaused}>
                      <StopIcon className="w-5 h-5" />
                    </Button>
                </div>
            </Card>
        </div>
      </div>
    </div>
  );
};

export default TextToSpeech;
