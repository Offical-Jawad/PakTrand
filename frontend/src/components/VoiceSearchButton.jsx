import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMicrophone, faMicrophoneSlash } from '@fortawesome/free-solid-svg-icons';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';

export default function VoiceSearchButton({ onResult, className = '' }) {
  const { language } = useLanguage();
  const { showToast } = useToast();
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState(null);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recog = new SpeechRecognition();
      recog.continuous = false;
      recog.interimResults = false;
      recog.lang = language === 'ur' ? 'ur-PK' : 'en-US';

      recog.onstart = () => {
        setIsListening(true);
      };

      recog.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (onResult && transcript) {
          onResult(transcript);
          showToast(
            language === 'ur' ? `آواز ریکارڈ: "${transcript}"` : `Voice Query: "${transcript}"`,
            'info'
          );
        }
        setIsListening(false);
      };

      recog.onerror = (event) => {
        console.warn('Speech recognition error:', event.error);
        setIsListening(false);
        if (event.error === 'not-allowed') {
          showToast(
            language === 'ur' ? 'مائیکروفون کی اجازت درکار ہے' : 'Microphone access denied',
            'error'
          );
        }
      };

      recog.onend = () => {
        setIsListening(false);
      };

      setRecognition(recog);
    }
  }, [language, onResult]);

  const handleToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!recognition) {
      showToast(
        language === 'ur'
          ? 'آپ کا براؤزر وائس سرچ کو سپورٹ نہیں کرتا'
          : 'Voice search is not supported by your browser',
        'info'
      );
      return;
    }

    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      try {
        recognition.lang = language === 'ur' ? 'ur-PK' : 'en-US';
        recognition.start();
        showToast(
          language === 'ur'
            ? '🎙️ بولیں... ہم سن رہے ہیں (مثلاً: لاہور میں اچھے ریسٹورنٹ)'
            : '🎙️ Speak now... (e.g. Best restaurants in Gujranwala)',
          'info'
        );
      } catch (err) {
        console.warn('Voice start failed', err);
      }
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={`relative p-2 rounded-xl transition-all flex items-center justify-center cursor-pointer ${
        isListening
          ? 'bg-red-500 text-white shadow-lg shadow-red-500/30 animate-pulse'
          : 'text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400'
      } ${className}`}
      title={isListening ? 'Listening...' : (language === 'ur' ? 'آواز سے تلاش کریں' : 'Search with Voice')}
    >
      <FontAwesomeIcon icon={isListening ? faMicrophone : faMicrophone} className="text-sm" />
      {isListening && (
        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-400 rounded-full animate-ping" />
      )}
    </button>
  );
}
