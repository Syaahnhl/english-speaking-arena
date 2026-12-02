// Web Speech API Assistant for Pronunciation, Text-to-Speech & Voice Helpers
// Supports American (en-US) & British (en-GB) accents with priority on clearest Natural/Google voices

export type SpeechAccent = 'US' | 'UK';

const ACCENT_STORAGE_KEY = 'esa_speech_accent';

class SpeechService {
  private synth: SpeechSynthesis | null = null;
  private accent: SpeechAccent = 'US';
  private voiceUS: SpeechSynthesisVoice | null = null;
  private voiceUK: SpeechSynthesisVoice | null = null;
  private listeners: Set<() => void> = new Set();

  constructor() {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(ACCENT_STORAGE_KEY);
      if (saved === 'US' || saved === 'UK') {
        this.accent = saved;
      }
      if ('speechSynthesis' in window) {
        this.synth = window.speechSynthesis;
        this.initVoices();
        if (this.synth.onvoiceschanged !== undefined) {
          this.synth.onvoiceschanged = () => this.initVoices();
        }
      }
    }
  }

  private scoreVoice(v: SpeechSynthesisVoice, targetLangPrefix: string): number {
    const lang = v.lang.replace('_', '-').toLowerCase();
    const name = v.name.toLowerCase();
    let score = 0;

    if (lang.startsWith(targetLangPrefix.toLowerCase())) {
      score += 100;
    } else if (lang.startsWith('en')) {
      score += 10;
    } else {
      return -1;
    }

    // Prioritize clearest Neural / Online Natural / Google voices
    if (name.includes('natural')) score += 60;
    if (name.includes('online')) score += 30;
    if (name.includes('google')) score += 50;
    if (name.includes('aria') || name.includes('jenny') || name.includes('libby') || name.includes('sonia')) score += 25;
    if (name.includes('samantha') || name.includes('daniel') || name.includes('karen')) score += 20;
    if (name.includes('female')) score += 5;

    return score;
  }

  private pickBestVoice(voices: SpeechSynthesisVoice[], targetLangPrefix: string): SpeechSynthesisVoice | null {
    let best: SpeechSynthesisVoice | null = null;
    let bestScore = -1;

    for (const v of voices) {
      const s = this.scoreVoice(v, targetLangPrefix);
      if (s > bestScore) {
        bestScore = s;
        best = v;
      }
    }
    return best;
  }

  private initVoices() {
    if (!this.synth) return;
    const voices = this.synth.getVoices();
    if (voices.length === 0) return;

    this.voiceUS = this.pickBestVoice(voices, 'en-US');
    this.voiceUK = this.pickBestVoice(voices, 'en-GB');
    this.notify();
  }

  private notify() {
    this.listeners.forEach(fn => fn());
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public getAccent(): SpeechAccent {
    return this.accent;
  }

  public setAccent(nextAccent: SpeechAccent, preview: boolean = false) {
    this.accent = nextAccent;
    if (typeof window !== 'undefined') {
      localStorage.setItem(ACCENT_STORAGE_KEY, nextAccent);
    }
    this.notify();
    if (preview) {
      this.speak(
        nextAccent === 'US' ? 'American English voice is active.' : 'British English voice is active.',
        0.95
      );
    }
  }

  public getActiveVoiceName(): string {
    const v = this.accent === 'UK' ? this.voiceUK : this.voiceUS;
    return v ? v.name : this.accent === 'UK' ? 'British English (en-GB)' : 'American English (en-US)';
  }

  public speak(text: string, rate: number = 0.95, onEnd?: () => void) {
    if (!this.synth) {
      if (onEnd) onEnd();
      return;
    }

    this.stop();

    const voices = this.synth.getVoices();
    if ((!this.voiceUS || !this.voiceUK) && voices.length > 0) {
      this.initVoices();
    }

    const utterance = new SpeechSynthesisUtterance(text);
    const chosenVoice = this.accent === 'UK' ? this.voiceUK : this.voiceUS;

    if (chosenVoice) {
      utterance.voice = chosenVoice;
      utterance.lang = chosenVoice.lang;
    } else {
      utterance.lang = this.accent === 'UK' ? 'en-GB' : 'en-US';
    }

    utterance.volume = 1.0;
    utterance.rate = Math.max(0.5, Math.min(rate, 2.0));
    utterance.pitch = 1.0;

    utterance.onend = () => {
      if (onEnd) onEnd();
    };

    utterance.onerror = () => {
      if (onEnd) onEnd();
    };

    this.synth.speak(utterance);
  }

  public stop() {
    if (this.synth) {
      this.synth.cancel();
    }
  }

  public isAvailable(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }
}

export const speechService = new SpeechService();
