import React, { useEffect, useState } from 'react';
import { Volume2, Square } from 'lucide-react';
import {
  getActiveSpeakingId,
  isQuestionSpeechSupported,
  stopQuestionSpeech,
  subscribeQuestionSpeech,
  toggleSpeakQuestion,
} from '../../utils/questionSpeech';

interface QuestionAudioButtonProps {
  questionId: string;
  text: string;
  rate?: number;
  className?: string;
}

/**
 * Cross-platform Vietnamese Read-Aloud button for math questions.
 * Works on iOS Safari, iPadOS, Android Chrome, macOS Safari/Chrome, Windows Chrome/Edge/Firefox.
 */
export const QuestionAudioButton: React.FC<QuestionAudioButtonProps> = ({
  questionId,
  text,
  rate = 0.92,
  className = '',
}) => {
  const [speakingId, setSpeakingId] = useState<string | null>(() => getActiveSpeakingId());
  const supported = isQuestionSpeechSupported();

  useEffect(() => {
    const unsub = subscribeQuestionSpeech(setSpeakingId);
    return () => {
      unsub();
      if (getActiveSpeakingId() === questionId) {
        stopQuestionSpeech();
      }
    };
  }, [questionId]);

  if (!supported) return null;

  const isSpeaking = speakingId === questionId;

  return (
    <button
      type="button"
      onClick={() => toggleSpeakQuestion(questionId, text, { rate })}
      aria-label={isSpeaking ? 'Dừng đọc câu hỏi' : 'Nghe đọc câu hỏi'}
      aria-pressed={isSpeaking}
      title={isSpeaking ? 'Dừng đọc' : 'Nghe đọc câu hỏi'}
      className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border font-extrabold text-xs transition-all duration-200 cursor-pointer shrink-0 min-h-[38px] min-w-[38px] ${
        isSpeaking
          ? 'bg-gradient-to-r from-cyan-300 via-sky-300 to-emerald-300 text-slate-950 border-cyan-200 shadow-[0_0_22px_rgba(34,211,238,0.65)] animate-pulse'
          : 'bg-cyan-400/15 hover:bg-cyan-400/25 border-cyan-300/50 hover:border-cyan-200 text-cyan-100 shadow-[0_0_16px_rgba(34,211,238,0.2)]'
      } ${className}`}
    >
      {isSpeaking ? (
        <Square className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true" />
      ) : (
        <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
      )}
      <span className="hidden sm:inline">{isSpeaking ? 'Đang đọc' : 'Nghe'}</span>
    </button>
  );
};
