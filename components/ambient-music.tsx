'use client'

import { useEffect } from 'react'

type AudioContextWindow = Window & { webkitAudioContext?: typeof AudioContext }

const melody = [
  [659.25, 783.99, 987.77], [587.33, 739.99, 880],
  [523.25, 659.25, 783.99], [587.33, 698.46, 880],
  [659.25, 783.99, 987.77], [783.99, 987.77, 1174.66],
  [698.46, 880, 1046.5], [587.33, 739.99, 880],
]

export function AmbientMusic() {
  useEffect(() => {
    let context: AudioContext | null = null
    let timer: ReturnType<typeof setInterval> | null = null
    let step = 0
    let started = false

    const playNote = (frequency: number, start: number, duration: number, ctx: AudioContext) => {
      const oscillator = ctx.createOscillator()
      const overtone = ctx.createOscillator()
      const gain = ctx.createGain()
      const overtoneGain = ctx.createGain()
      const filter = ctx.createBiquadFilter()
      oscillator.type = 'sine'
      oscillator.frequency.setValueAtTime(frequency, start)
      overtone.type = 'triangle'
      overtone.frequency.setValueAtTime(frequency * 2.01, start)
      filter.type = 'lowpass'
      filter.frequency.setValueAtTime(1500, start)
      gain.gain.setValueAtTime(0.0001, start)
      gain.gain.linearRampToValueAtTime(0.022, start + 0.05)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
      overtoneGain.gain.setValueAtTime(0.0001, start)
      overtoneGain.gain.linearRampToValueAtTime(0.0035, start + 0.04)
      overtoneGain.gain.exponentialRampToValueAtTime(0.0001, start + duration * 0.72)
      oscillator.connect(filter)
      overtone.connect(overtoneGain)
      overtoneGain.connect(filter)
      filter.connect(gain)
      gain.connect(ctx.destination)
      oscillator.start(start)
      overtone.start(start)
      oscillator.stop(start + duration + 0.03)
      overtone.stop(start + duration + 0.03)
    }

    const playPhrase = () => {
      if (!context || context.state !== 'running') return
      const chord = melody[step % melody.length]
      const start = context.currentTime + 0.06
      chord.forEach((frequency, index) => playNote(frequency, start + index * 0.075, 2.35 + index * 0.12, context!))
      step += 1
    }

    const startMusic = async () => {
      if (started) return
      const AudioContextClass = window.AudioContext || (window as AudioContextWindow).webkitAudioContext
      if (!AudioContextClass) return
      try {
        context = new AudioContextClass()
        await context.resume()
        if (context.state !== 'running') return
        started = true
        playPhrase()
        timer = setInterval(playPhrase, 2800)
        window.removeEventListener('pointerdown', startMusic)
        window.removeEventListener('keydown', startMusic)
      } catch {
        // Browser autoplay restrictions may require a user gesture.
      }
    }

    void startMusic()
    window.addEventListener('pointerdown', startMusic)
    window.addEventListener('keydown', startMusic)
    return () => {
      window.removeEventListener('pointerdown', startMusic)
      window.removeEventListener('keydown', startMusic)
      if (timer) clearInterval(timer)
      void context?.close()
    }
  }, [])
  return null
}