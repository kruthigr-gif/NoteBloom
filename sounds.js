// NoteBloom Synthesized Sound Effects System
// Built using Web Audio API for lightweight, offline-ready micro-interactions

class SoundController {
    constructor() {
        this.ctx = null;
        this.muted = false;
    }

    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    toggleMute() {
        this.muted = !this.muted;
        return this.muted;
    }

    // A tiny organic tick sound for keyboard or general UI hover clicks
    playTick() {
        if (this.muted) return;
        this.init();
        const now = this.ctx.currentTime;
        
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(1500, now + 0.04);
        
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
        
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        
        osc.start(now);
        osc.stop(now + 0.05);
    }

    // A gorgeous, crisp upward arpeggio for successful AI modifications
    playSuccess() {
        if (this.muted) return;
        this.init();
        const now = this.ctx.currentTime;

        const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
        notes.forEach((freq, idx) => {
            const time = now + (idx * 0.07);
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();

            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, time);

            gain.gain.setValueAtTime(0.12, time);
            gain.gain.exponentialRampToValueAtTime(0.001, time + 0.25);

            osc.connect(gain);
            gain.connect(this.ctx.destination);

            osc.start(time);
            osc.stop(time + 0.3);
        });
    }

    // A rewarding, rich retro-modern fanfare for Leveling Up
    playLevelUp() {
        if (this.muted) return;
        this.init();
        const now = this.ctx.currentTime;

        const chords = [
            { f: 261.63, delay: 0 },    // C4
            { f: 329.63, delay: 0.05 }, // E4
            { f: 392.00, delay: 0.1 },  // G4
            { f: 523.25, delay: 0.15 }, // C5
            { f: 659.25, delay: 0.2 },  // E5
            { f: 783.99, delay: 0.25 }, // G5
            { f: 1046.50, delay: 0.3 }  // C6
        ];

        chords.forEach((chord) => {
            const time = now + chord.delay;
            
            // Core oscillator
            const osc = this.ctx.createOscillator();
            // Harmony oscillator for fullness
            const subOsc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(chord.f, time);
            
            subOsc.type = 'triangle';
            subOsc.frequency.setValueAtTime(chord.f * 1.005, time); // slight detune

            gain.gain.setValueAtTime(0.08, time);
            gain.gain.exponentialRampToValueAtTime(0.001, time + 0.6);

            osc.connect(gain);
            subOsc.connect(gain);
            gain.connect(this.ctx.destination);

            osc.start(time);
            subOsc.start(time);
            
            osc.stop(time + 0.7);
            subOsc.stop(time + 0.7);
        });
    }

    // A soothing, resonance-rich tibetan bell sound for Pomodoro completion
    playChime() {
        if (this.muted) return;
        this.init();
        const now = this.ctx.currentTime;

        // Create fundamental and nice harmonics
        const frequencies = [440, 554.37, 659.25, 880, 1108.73]; // A4, C#5, E5, A5, C#6
        frequencies.forEach((freq, idx) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now);

            // Lower volume for higher harmonics
            const vol = 0.15 / (idx + 1);
            gain.gain.setValueAtTime(vol, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);

            osc.connect(gain);
            gain.connect(this.ctx.destination);

            osc.start(now);
            osc.stop(now + 2.0);
        });
    }
}

window.sounds = new SoundController();
