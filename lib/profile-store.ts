import { Watch, dialBucket, materialBucket } from './watch-data'

export interface Profile {
  choices: Watch[]
  smallDial: number
  medDial: number
  largeDial: number
  precious: number
  practical: number
  tags: Record<string, number>
}

export function createProfile(): Profile {
  return {
    choices: [],
    smallDial: 0,
    medDial: 0,
    largeDial: 0,
    precious: 0,
    practical: 0,
    tags: {},
  }
}

export function recordChoice(profile: Profile, watch: Watch): Profile {
  const newProfile = { ...profile }
  newProfile.choices = [...profile.choices, watch]
  newProfile.tags = { ...profile.tags }
  
  const db = dialBucket(watch.diameter)
  if (db === 'small') newProfile.smallDial++
  else if (db === 'medium') newProfile.medDial++
  else newProfile.largeDial++

  const mb = materialBucket(watch.material)
  if (mb === 'precious') newProfile.precious++
  else newProfile.practical++

  watch.tags.forEach(t => {
    newProfile.tags[t] = (newProfile.tags[t] || 0) + 1
  })

  return newProfile
}

export interface DialLabel {
  label: string
  sub: string
  sp: number
  mp: number
  lp: number
}

export function getDialLabel(profile: Profile): DialLabel | null {
  const { smallDial: s, medDial: m, largeDial: l } = profile
  const total = s + m + l
  if (!total) return null

  const sp = Math.round((s / total) * 100)
  const mp = Math.round((m / total) * 100)
  const lp = Math.round((l / total) * 100)

  let label: string
  let sub: string

  if (s > l * 1.5) {
    label = 'Smaller Dials'
    sub = 'You tend toward refined, wearable proportions — typically under 40mm.'
  } else if (l > s * 1.5) {
    label = 'Larger Dials'
    sub = 'You gravitate toward presence on the wrist — 42mm and above.'
  } else {
    label = 'Versatile Sizing'
    sub = 'No strong preference — you judge each watch on its own merits.'
  }

  return { label, sub, sp, mp, lp }
}

export interface MaterialLabel {
  label: string
  sub: string
  pp: number
  rp: number
}

export function getMaterialLabel(profile: Profile): MaterialLabel | null {
  const { precious: p, practical: r } = profile
  const total = p + r
  if (!total) return null

  const pp = Math.round((p / total) * 100)
  const rp = Math.round((r / total) * 100)

  let label: string
  let sub: string

  if (p > r * 1.5) {
    label = 'Precious Metal'
    sub = 'You lean toward gold and platinum — the tactile richness of precious case material matters to you.'
  } else if (r > p * 1.5) {
    label = 'Steel & Modern Materials'
    sub = 'You prefer steel, titanium, and technical materials — durability and understated confidence.'
  } else {
    label = 'Material Agnostic'
    sub = 'You value the watch itself over the case material — a sign of a discerning eye.'
  }

  return { label, sub, pp, rp }
}

export interface Persona {
  title: string
  body: string
}

export function getPersona(profile: Profile): Persona {
  const { smallDial: s, largeDial: l, precious: p, practical: r } = profile

  const personas: Array<{ cond: () => boolean; title: string; body: string }> = [
    {
      cond: () => s > l && p > r,
      title: 'The Restrained Connoisseur',
      body: 'Smaller cases in precious metal — you understand that restraint is the ultimate luxury. Your collection would likely favour dress watches and independent makers.',
    },
    {
      cond: () => l > s && r > p,
      title: 'The Modern Sportsman',
      body: 'Large cases in steel or technical materials — you want a watch that commands presence without pretension. Integrated bracelets and bold dials appeal to you.',
    },
    {
      cond: () => s > l && r > p,
      title: 'The Understated Purist',
      body: 'Smaller dials in practical materials — you gravitate toward wearability and everyday character. German and independent makers likely resonate with you.',
    },
    {
      cond: () => l > s && p > r,
      title: 'The Bold Traditionalist',
      body: 'Larger cases in precious metals — you want a statement that also signals heritage. Think Day-Date, Offshore, or a Breguet marine chronograph.',
    },
    {
      cond: () => true,
      title: 'The Developing Collector',
      body: 'Your profile is still forming — keep making choices and your preferences will sharpen into a clear identity.',
    },
  ]

  return personas.find(p => p.cond()) || personas[personas.length - 1]
}

export function getTopTags(profile: Profile, count = 4): string[] {
  return Object.entries(profile.tags)
    .sort((a, b) => b[1] - a[1])
    .slice(0, count)
    .map(e => e[0])
}

export function getStyleScores(profile: Profile): Record<string, number> {
  const scores: Record<string, number> = {}
  profile.choices.forEach(w => {
    const cat = w.cat === 'D' ? 'Dress' : w.cat === 'S' ? 'Sports' : 'Tool'
    scores[cat] = (scores[cat] || 0) + 1
  })
  return scores
}
