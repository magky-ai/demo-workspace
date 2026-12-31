// ==UserScript==
// @name         Video Speed & Picture-in-Picture Helper
// @version      1.0.0
// @description  Remembers your preferred HTML5 video playback speed (0.75x-2.5x) and provides one-click Picture-in-Picture controls.
// @match        https://example.com/*
// @run-at       document-idle
// ==/UserScript==

const SPEED_KEY = 'preferred_playback_rate'

function getPrimaryVideo(): HTMLVideoElement | null {
  const videos = Array.from(document.querySelectorAll<HTMLVideoElement>('video'))
  return videos.find((v) => v.readyState > 0 || v.offsetWidth > 160) ?? videos[0] ?? null
}

function applySpeed(rate: number): { applied: boolean; rate: number } {
  const clamped = Math.min(3, Math.max(0.5, Number(rate) || 1))
  GM_setValue(SPEED_KEY, clamped)
  const video = getPrimaryVideo()
  if (!video) {
    return { applied: false, rate: clamped }
  }
  video.playbackRate = clamped
  return { applied: true, rate: clamped }
}

const savedRate = Number(GM_getValue(SPEED_KEY, 1)) || 1
if (savedRate !== 1) {
  applySpeed(savedRate)
}

for (const preset of [1, 1.25, 1.5, 2]) {
  GME_registerMenuCommand({
    id: `video-speed-${preset}`,
    text: `Video Speed: ${preset}x`,
    action: () => {
      applySpeed(preset)
    },
  })
}

GME_registerMenuCommand({
  id: 'toggle-pip',
  text: 'Toggle Picture-in-Picture',
  action: () => {
    const video = getPrimaryVideo()
    if (!video) return
    if (document.pictureInPictureElement) {
      void document.exitPictureInPicture()
    } else if (typeof video.requestPictureInPicture === 'function') {
      void video.requestPictureInPicture()
    }
  },
})

void GME_registerWebMcpTool({
  name: 'set_video_playback',
  description: 'Adjust HTML5 video playback speed (0.5x to 3.0x) or toggle Picture-in-Picture mode.',
  inputSchema: {
    type: 'object',
    properties: {
      speed: { type: 'number', description: 'Target playback rate between 0.5 and 3.0' },
      pictureInPicture: { type: 'boolean', description: 'Toggle Picture-in-Picture mode when true' },
    },
  },
  execute: async (args) => {
    const input = (args ?? {}) as { speed?: number; pictureInPicture?: boolean }
    let speedResult = { applied: false, rate: Number(GM_getValue(SPEED_KEY, 1)) || 1 }
    if (typeof input.speed === 'number') {
      speedResult = applySpeed(input.speed)
    }
    let pipActive = Boolean(document.pictureInPictureElement)
    if (input.pictureInPicture) {
      const video = getPrimaryVideo()
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture()
        pipActive = false
      } else if (video && typeof video.requestPictureInPicture === 'function') {
        await video.requestPictureInPicture()
        pipActive = true
      }
    }
    return { ...speedResult, pipActive }
  },
})
