'use client'

import { Profile, getDialLabel, getMaterialLabel, getPersona, getTopTags, getStyleScores } from '@/lib/profile-store'

interface WatchProfileProps {
  profile: Profile
}

export function WatchProfile({ profile }: WatchProfileProps) {
  const total = profile.choices.length

  if (total < 3) {
    return (
      <section className="py-20 px-5 md:px-10 max-w-[1160px] mx-auto border-t border-wr-border" id="profileSection">
        <p className="text-[0.44rem] tracking-[0.55em] uppercase text-wr-amber font-light mb-2.5">
          Your Taste
        </p>
        <h2 className="font-serif text-3xl md:text-4xl font-light text-wr-text leading-tight">
          Watch Profile
        </h2>
        <div className="w-9 h-px bg-wr-amber-dk my-3.5 opacity-50" />
        <p className="text-[0.7rem] font-light text-wr-text-mid leading-relaxed max-w-md mb-8">
          Make a few choices above and we&apos;ll build your personal watch profile.
        </p>

        <div className="text-center py-16">
          <div className="text-4xl opacity-20 mb-4">◎</div>
          <p className="font-serif text-xl font-light text-wr-text-mid mb-1.5">
            No profile yet
          </p>
          <p className="text-sm font-light text-wr-text-dim">
            Make 3 or more choices to unlock your profile
          </p>
        </div>
      </section>
    )
  }

  const dial = getDialLabel(profile)
  const material = getMaterialLabel(profile)
  const persona = getPersona(profile)
  const topTags = getTopTags(profile)
  const styleScores = getStyleScores(profile)
  const styleEntries = Object.entries(styleScores).sort((a, b) => b[1] - a[1])
  const styleColors = ['#c0a888', '#a0b8c0', '#a8c0a0']

  return (
    <section className="py-20 px-5 md:px-10 max-w-[1160px] mx-auto border-t border-wr-border" id="profileSection">
      <p className="text-[0.44rem] tracking-[0.55em] uppercase text-wr-amber font-light mb-2.5">
        Your Taste
      </p>
      <h2 className="font-serif text-3xl md:text-4xl font-light text-wr-text leading-tight">
        Watch Profile
      </h2>
      <div className="w-9 h-px bg-wr-amber-dk my-3.5 opacity-50" />
      <p className="text-[0.7rem] font-light text-wr-text-mid leading-relaxed max-w-md mb-8">
        Based on {total} choice{total !== 1 ? 's' : ''} — updates with every selection.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
        {/* Dial size card */}
        {dial && (
          <div className="bg-wr-bg2 border border-wr-border rounded-sm p-6">
            <div className="text-[0.42rem] tracking-[0.5em] uppercase text-wr-text-dim font-light mb-3">
              Dial Size Preference
            </div>
            <div className="font-serif text-2xl font-light text-wr-text leading-tight mb-3.5">
              {dial.label}
            </div>
            <div className="mt-2">
              <div className="flex justify-between text-[0.48rem] text-wr-text-mid font-light mb-2">
                <span>Smaller (≤39mm)</span>
                <span>Larger (≥42mm)</span>
              </div>
              <div className="h-1.5 bg-wr-bg3 rounded-sm relative">
                <div
                  className="absolute w-3.5 h-3.5 rounded-full bg-wr-text border-2 border-wr-bg top-1/2 -translate-y-1/2 shadow-[0_2px_8px_rgba(60,45,30,0.2)] transition-all duration-700"
                  style={{
                    left: `${dial.sp > dial.lp ? (dial.sp / (dial.sp + dial.mp + dial.lp)) * 50 : 100 - (dial.lp / (dial.sp + dial.mp + dial.lp)) * 50}%`,
                    transform: 'translate(-50%, -50%)'
                  }}
                />
              </div>
              <div className="text-center text-[0.42rem] text-wr-text-dim font-light mt-2.5">
                {dial.sp}% small · {dial.mp}% medium · {dial.lp}% large
              </div>
            </div>
            <p className="text-sm font-light text-wr-text-mid leading-relaxed mt-3">
              {dial.sub}
            </p>
          </div>
        )}

        {/* Material card */}
        {material && (
          <div className="bg-wr-bg2 border border-wr-border rounded-sm p-6">
            <div className="text-[0.42rem] tracking-[0.5em] uppercase text-wr-text-dim font-light mb-3">
              Material Preference
            </div>
            <div className="font-serif text-2xl font-light text-wr-text leading-tight mb-3.5">
              {material.label}
            </div>
            <div className="mt-2">
              <div className="flex justify-between text-[0.48rem] text-wr-text-mid font-light mb-2">
                <span>Precious Metal</span>
                <span>Steel & Technical</span>
              </div>
              <div className="h-1.5 bg-wr-bg3 rounded-sm relative">
                <div
                  className="absolute w-3.5 h-3.5 rounded-full bg-wr-text border-2 border-wr-bg top-1/2 -translate-y-1/2 shadow-[0_2px_8px_rgba(60,45,30,0.2)] transition-all duration-700"
                  style={{
                    left: `${100 - material.pp}%`,
                    transform: 'translate(-50%, -50%)'
                  }}
                />
              </div>
              <div className="text-center text-[0.42rem] text-wr-text-dim font-light mt-2.5">
                {material.pp}% precious · {material.rp}% steel & technical
              </div>
            </div>
            <p className="text-sm font-light text-wr-text-mid leading-relaxed mt-3">
              {material.sub}
            </p>
          </div>
        )}

        {/* Style affinity card */}
        {styleEntries.length > 0 && (
          <div className="bg-wr-bg2 border border-wr-border rounded-sm p-6">
            <div className="text-[0.42rem] tracking-[0.5em] uppercase text-wr-text-dim font-light mb-3">
              Watch Category Affinity
            </div>
            <div className="mt-1">
              {styleEntries.map(([name, count], i) => (
                <div key={name} className="mb-2.5">
                  <div className="flex justify-between text-xs text-wr-text-mid font-light mb-1.5">
                    <span>{name}</span>
                    <span>{Math.round((count / total) * 100)}%</span>
                  </div>
                  <div className="h-1.5 bg-wr-bg3 rounded-sm overflow-hidden">
                    <div
                      className="h-1.5 rounded-sm transition-all duration-700"
                      style={{
                        width: `${Math.round((count / total) * 100)}%`,
                        backgroundColor: styleColors[i] || '#c0b8a8'
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Top tags card */}
        {topTags.length > 0 && (
          <div className="bg-wr-bg2 border border-wr-border rounded-sm p-6">
            <div className="text-[0.42rem] tracking-[0.5em] uppercase text-wr-text-dim font-light mb-3">
              Recurring Keywords
            </div>
            <div className="font-serif text-lg font-light text-wr-text leading-tight mb-3">
              {topTags[0]}
            </div>
            <p className="text-sm font-light text-wr-text-mid leading-relaxed">
              Your choices frequently feature: {topTags.join(', ')}.
            </p>
          </div>
        )}

        {/* Persona card */}
        <div className="md:col-span-2 bg-wr-text rounded-sm p-7 text-wr-bg">
          <div className="text-[0.42rem] tracking-[0.5em] uppercase text-wr-bg/40 font-light mb-2">
            Your Watch Personality
          </div>
          <h3 className="font-serif text-2xl font-light text-wr-bg leading-tight mb-2.5">
            {persona.title}
          </h3>
          <p className="text-sm font-light text-wr-bg/65 leading-relaxed max-w-xl">
            {persona.body}
          </p>
          {topTags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {topTags.map(tag => (
                <span
                  key={tag}
                  className="text-[0.42rem] tracking-[0.25em] uppercase px-3 py-1 rounded-sm border border-wr-bg/15 text-wr-bg/60 font-light"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
