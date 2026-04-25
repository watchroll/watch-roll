'use client'

import { useState, useCallback } from 'react'
import { Watch } from '@/lib/watch-data'
import { Profile, createProfile, recordChoice } from '@/lib/profile-store'
import { ThisOrThat } from '@/components/this-or-that'
import { WatchProfile } from '@/components/watch-profile'
import { SwipeMarketplace } from '@/components/swipe-marketplace'
import { WatchToast } from '@/components/watch-toast'

export default function WatchCurator() {
  const [profile, setProfile] = useState<Profile>(createProfile)

  const handleChoice = useCallback((watch: Watch) => {
    setProfile(p => recordChoice(p, watch))
  }, [])

  const handleProfileReady = useCallback(() => {
    // Profile is ready, could scroll or trigger animation
  }, [])

  return (
    <main className="min-h-screen relative z-10 overflow-x-hidden">
      <ThisOrThat 
        profile={profile} 
        onChoice={handleChoice}
        onProfileReady={handleProfileReady}
      />
      <WatchProfile profile={profile} />
      <SwipeMarketplace profile={profile} />
      <WatchToast />
    </main>
  )
}
