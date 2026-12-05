'use client'

import { useEffect, useRef, useState } from 'react'
import { Music2, Pause, Play } from 'lucide-react'

type AudioContextWindow = Window & { webkitAudioContext?: typeof AudioContext }

const melody = [
  [659.25, 783.99, 987.77],
  [587.33, 739.99, 880],
  [523.25, 659.25, 783.99],
  [587.33, 698.46, 880],
  [659.25, 783.99, 987.77],
  [783.99, 987.77, 1174.66],
  [698.46, 880, 1046.5],
  [587.33, 739.99, 880],
]

export function AmbientMusic() {
  const [playing, setPlaying] = useState(false)
  const [supported, setSupported] = useState(true)
  const contextRef = useRef<AudioContext | null>(null)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const stepRef = useRef(0)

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
    filter.frequency.setValueAtTime(1800, start)

    gain.gain.setValueAtTime(0.0001, start)
    gain.gain.linearRampToValueAtTime(0.035, start + 0.035)
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
    overtoneGain.gain.setValueAtTime(0.0001, start)
    overtoneGain.gain.linearRampToValueAtTime(0.006, start + 0.025)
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
    const ctx = contextRef.current
    if (!ctx || ctx.state !== 'running') return
    const chord = melody[stepRef.current % melody.length]
    const start = ctx.currentTime + 0.06
    chord.forEach((frequency, index) => {
      playNote(frequency, start + index * 0.075, 2.35 + index * 0.12, ctx)
    })
    stepRef.current += 1
  }

  const toggle = async () => {
    const AudioContextClass = window.AudioContext || (window as AudioContextWindow).webkitAudioContext
    if (!AudioContextClass) {
      setSupported(false)
      return
    }

    if (playing) {
      if (timerRef.current) clearInterval(timerRef.current)
      timerRef.current = null
      await contextRef.current?.suspend()
      setPlaying(false)
      return
    }

    const ctx = contextRef.current ?? new AudioContextClass()
    contextRef.current = ctx
    await ctx.resume()
    playPhrase()
    timerRef.current = setInterval(playPhrase, 2800)
    setPlaying(true)
  }

  useEffect(() => () => {
    if (timerRef.current) clearInterval(timerRef.current)
    void contextRef.current?.close()
  }, [])

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={playing ? 'Désactiver la musique' : 'Activer la musique'}
      aria-pressed={playing}
      title={supported ? (playing ? 'Désactiver la musique' : 'Ambiance piano romantique') : 'Audio non disponible sur ce navigateur'}
      className="fixed bottom-[calc(5.4rem+env(safe-area-inset-bottom))] right-4 z-40 inline-flex h-11 items-center gap-2 rounded-full border border-[#c8b79f]/70 bg-[#f7f2e9]/95 px-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#514536] shadow-lg backdrop-blur-md transition hover:bg-[#eee4d6] active:scale-95 md:bottom-6 md:right-6"
    >
      {playing ? <Pause className="size-4" /> : <Music2 className="size-4" />}
      <span>{playing ? 'Pause' : 'Musique'}</span>
      {playing ? <span className="flex items-end gap-0.5" aria-hidden="true"><i className="h-2 w-0.5 animate-pulse bg-current" /><i className="h-3 w-0.5 animate-pulse bg-current [animation-delay:150ms]" /><i className="h-1.5 w-0.5 animate-pulse bg-current [animation-delay:300ms]" /></span> : <Play className="size-3" />}
    </button>
  )
}
