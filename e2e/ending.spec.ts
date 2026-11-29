import { expect, test } from '@playwright/test'

const EARLIER_PLACES = [
  'zamosc',
  'kazimierz-dolny',
  'pulawy',
  'wlodawa',
  'poleski-park-narodowy',
  'roztocze',
  'zwierzyniec',
  'bilgoraj',
  'kock',
] as const

test(
  'po rozprawie w Lublinie gra pokazuje zakończenie i pozwala zacząć od nowa',
  { tag: '@scene' },
  async ({ page }, testInfo) => {
    test.skip(
      testInfo.project.name === 'mobile',
      'Emulacja telefonu renderuje WebGL programowo, ekran ładowania nie zdąży się otworzyć',
    )
    test.setTimeout(240_000)
    await page.addInitScript((places) => {
      if (localStorage.getItem('czarcia-lapa-paszport')) return
      const settings = { quality: 'low', musicVolume: 0.6, sfxVolume: 0 }
      const earnedAt = '2026-11-10T10:00:00.000Z'
      const stamps = Object.fromEntries(places.map((place) => [place, { earnedAt }]))
      localStorage.setItem(
        'czarcia-lapa-paszport',
        JSON.stringify({ state: { stamps, settings, introSeen: true }, version: 1 }),
      )
      const journey = { placeId: 'lublin', focus: [0, 0, 0], phase: 'outro', stages: {} }
      localStorage.setItem('czarcia-lapa-wyprawa', JSON.stringify({ state: journey, version: 1 }))
    }, EARLIER_PLACES)

    await page.goto('/')
    await page.getByRole('button', { name: 'Zagraj' }).click({ timeout: 90_000 })
    const narrator = page.getByRole('dialog', { name: 'Szaro mówi' })
    await expect(narrator.getByText('Muzeum Narodowym')).toBeAttached({ timeout: 90_000 })
    await narrator.getByRole('button', { name: 'Pomiń' }).click()

    const ending = page.getByRole('dialog', { name: 'Koniec wyprawy' })
    await expect(ending.getByText('Zebrane pieczęcie: 10 / 11')).toBeVisible()
    await expect(ending.getByText('Na mapie czekają jeszcze: Chełm.')).toBeAttached()

    await ending.getByRole('button', { name: 'Zagraj od nowa' }).click()
    await expect(ending).toBeHidden()
    await expect(page.getByRole('button', { name: 'Otwórz Paszport Lubelski' })).toContainText(
      '0/11',
    )
    await expect(narrator.getByText('Cześć, jestem Szaro')).toBeAttached()
  },
)
