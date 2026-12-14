
export class SoundManager {
    private audioContext: AudioContext | null = null;
    private enabled: boolean = true;
    private static instance: SoundManager;

    private constructor() {
        this.initAudio();
    }

    public static getInstance(): SoundManager {
        if (!SoundManager.instance) {
            SoundManager.instance = new SoundManager();
        }
        return SoundManager.instance;
    }

    private initAudio() {
        try {
            const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
            if (AudioContextClass) {
                this.audioContext = new AudioContextClass();
            }
        } catch (e) {
            console.warn('Web Audio API not supported', e);
        }
    }

    private resumeContext() {
        if (this.audioContext && this.audioContext.state === 'suspended') {
            this.audioContext.resume().catch(e => console.error(e));
        }
    }

    public playRotateSound() {
        if (!this.enabled || !this.audioContext) return;
        this.resumeContext();
        const now = this.audioContext.currentTime;
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        // Spec: waveform: "sine", startFreq: 200, endFreq: 900, freqRamp: 0.05, initialVolume: 0.38, duration: 0.12
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(200, now);
        oscillator.frequency.exponentialRampToValueAtTime(900, now + 0.05);
        
        gainNode.gain.setValueAtTime(0.38, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
        
        oscillator.start(now);
        oscillator.stop(now + 0.12);
    }

    public playClickSound() {
        if (!this.enabled || !this.audioContext) return;
        this.resumeContext();
        const now = this.audioContext.currentTime;
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        // Spec: waveform: "triangle", startFreq: 460, endFreq: 890, freqRamp: 0.03, initialVolume: 0.23, duration: 0.02
        oscillator.type = 'triangle';
        oscillator.frequency.setValueAtTime(460, now);
        oscillator.frequency.exponentialRampToValueAtTime(890, now + 0.03);

        gainNode.gain.setValueAtTime(0.23, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.02);

        oscillator.start(now);
        oscillator.stop(now + 0.02);
    }

    public playScrambleSound() {
        if (!this.enabled || !this.audioContext) return;
        this.resumeContext();
        const now = this.audioContext.currentTime;
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        // Spec: waveform: "triangle", startFreq: 400, endFreq: 1200, freqRamp: 0.4, initialVolume: 0.3, duration: 0.5
        oscillator.type = 'triangle';
        oscillator.frequency.setValueAtTime(400, now);
        oscillator.frequency.exponentialRampToValueAtTime(1200, now + 0.4);

        gainNode.gain.setValueAtTime(0.3, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.5);

        oscillator.start(now);
        oscillator.stop(now + 0.5);
    }

    public playResetSound() {
        if (!this.enabled || !this.audioContext) return;
        this.resumeContext();
        const now = this.audioContext.currentTime;
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        // Spec: waveform: "sine", startFreq: 100, endFreq: 330, freqRamp: 0.12, initialVolume: 0.24, duration: 0.37
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(100, now);
        oscillator.frequency.exponentialRampToValueAtTime(330, now + 0.12);

        gainNode.gain.setValueAtTime(0.24, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.37);

        oscillator.start(now);
        oscillator.stop(now + 0.37);
    }

    public toggle(): boolean {
        this.enabled = !this.enabled;
        return this.enabled;
    }

    public isEnabled(): boolean {
        return this.enabled;
    }
}
