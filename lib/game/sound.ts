export type SfxName =
  | 'click'
  | 'confirm'
  | 'select'
  | 'back'
  | 'open'
  | 'step1'
  | 'step2'
  | 'door'

const SFX_URLS: Record<SfxName, string> = {
  click: '/game/audio/click.ogg',
  confirm: '/game/audio/confirm.ogg',
  select: '/game/audio/select.ogg',
  back: '/game/audio/back.ogg',
  open: '/game/audio/open.ogg',
  step1: '/game/audio/step1.ogg',
  step2: '/game/audio/step2.ogg',
  door: '/game/audio/door.ogg',
}

class SoundEngine {
  private muted = false
  private stepToggle = false
  private lastStepAt = 0

  setMuted(muted: boolean) {
    this.muted = muted
  }

  isMuted(): boolean {
    return this.muted
  }

  play(name: SfxName, volume = 0.25) {
    if (this.muted || typeof window === 'undefined') return
    try {
      const audio = new Audio(SFX_URLS[name])
      audio.volume = volume
      void audio.play().catch(() => {
        // Ignore autoplay restrictions before first user gesture
      })
    } catch {
      // Ignore unsupported audio environments
    }
  }

  playStep() {
    const now = performance.now()
    if (now - this.lastStepAt < 230) return
    this.lastStepAt = now
    this.stepToggle = !this.stepToggle
    this.play(this.stepToggle ? 'step1' : 'step2', 0.1)
  }
}

export const soundEngine = new SoundEngine()
