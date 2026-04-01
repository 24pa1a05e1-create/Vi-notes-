import React, { useState, useRef, useEffect, KeyboardEvent, ChangeEvent } from 'react';
import './BasicEditor.css';

interface KeyStrokeData {
  key: string;
  timestamp: number;
  type: 'down' | 'up';
}

interface BasicEditorProps {
  onSessionStart?: () => void;
}

const BasicEditor = ({ onSessionStart }: BasicEditorProps) => {
  const [content, setContent] = useState<string>('');
  const [isFocused, setIsFocused] = useState(false);
  const [metrics, setMetrics] = useState({ wpm: 0, corrections: 0 });
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  
  // Ref to hold background tracking data silently
  const keyLogSession = useRef<KeyStrokeData[]>([]);
  const lastActiveRef = useRef(Date.now());
  const correctionsRef = useRef(0);
  const startTimeRef = useRef<number | null>(null);

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    const timestamp = Date.now();
    lastActiveRef.current = timestamp;
    
    // Start session on first keystroke
    if (!startTimeRef.current && e.key.length === 1) {
      startTimeRef.current = timestamp;
      if (onSessionStart) onSessionStart();
    }
    
    // Keep reference log of keystrokes silently mapped
    keyLogSession.current!.push({
      key: e.key,
      timestamp,
      type: 'down'
    });

    if (e.key === 'Backspace' || e.key === 'Delete') {
      correctionsRef.current = (correctionsRef.current ?? 0) + 1;
    }
    
    // Periodically update UI metrics (not part of the core tracking loop for performance)
    updateMetrics();
  };

  const handleKeyUp = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    keyLogSession.current!.push({
      key: e.key,
      timestamp: Date.now(),
      type: 'up'
    });
  };

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
  };
  
  const updateMetrics = () => {
    const start = startTimeRef.current;
    if (!start) return;
    
    const words = content.trim().split(/\s+/).filter((w: string) => w.length > 0).length;
    const elapsedMinutes = (Date.now() - start) / 60000;
    
    setMetrics({
      wpm: elapsedMinutes > 0 ? Math.round(words / elapsedMinutes) : 0,
      corrections: correctionsRef.current ?? 0
    });
  };

  // Ensure textarea focuses properly to capture input
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  }, []);

  return (
    <div className={`editor-container ${isFocused ? 'focused' : ''}`}>
      <div className="editor-toolbar">
        <span className="editor-mode">Distraction-Free Mode</span>
        <div className="metrics-badge">
          <span>{metrics.wpm} WPM</span>
          <span className="divider">•</span>
          <span>{metrics.corrections} Corrections</span>
        </div>
      </div>
      
      <div className="textarea-container">
        <textarea
          ref={textareaRef}
          className="main-textarea"
          value={content}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onKeyUp={handleKeyUp}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Start typing your thoughts here... Keyboard patterns and timing are captured silently in the background."
          spellCheck="false"
        />
        <div className="focus-indicator"></div>
      </div>
      
      <div className="editor-footer">
        <div className="word-count">
          {content.trim() === '' ? 0 : content.trim().split(/\s+/).filter((w: string) => w.length > 0).length} words
        </div>
        <div className="secure-badge">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="14" height="14">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Keystroke Analysis Active
        </div>
      </div>
    </div>
  );
};

export default BasicEditor;
