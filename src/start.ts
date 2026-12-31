const mobile =
  /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) ||
  matchMedia('(any-pointer: coarse)').matches

const mobileNotice = document.querySelector<HTMLDialogElement>('#mobile-notice')
if (mobile && mobileNotice) {
  document.querySelector<HTMLElement>('#loading')?.setAttribute('hidden', '')
  const goBtn = document.querySelector<HTMLButtonElement>('#go-mobile-web')
  goBtn?.addEventListener('click', () => {
    location.href = 'https://bharathorizon4mobile.vercel.app/'
  })
  mobileNotice.addEventListener('cancel', e => e.preventDefault())
  mobileNotice.showModal()
} else {
  mobileNotice?.remove()
  const { sound } = await import('./sound.ts')
  const audio = sound()
  const { startGame } = await import('./main.ts')
  await startGame(audio)
}

export {}
