import { useEffect, useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { OnboardingScreen } from '@/components/OnboardingScreen'
import { SplashScreen } from '@/components/SplashScreen'
import { DesktopDeviceFrame } from '@/components/layout/DesktopDeviceFrame'
import { Header } from '@/components/layout/Header'
import { MobileTabBar } from '@/components/layout/MobileTabBar'
import { cn } from '@/lib/utils'

/** Application layout: SplashScreen -> OnboardingScreen -> Homepage on every load/refresh. */
export function Layout() {
  const { pathname, search } = useLocation()
  const navigate = useNavigate()
  const [showSplash, setShowSplash] = useState(true)
  const [showOnboarding, setShowOnboarding] = useState(true)

  useEffect(() => {
    if (window.self !== window.top) {
      document.documentElement.classList.add('in-device-frame')
    }
    return () => {
      document.documentElement.classList.remove('in-device-frame')
    }
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname, search])

  const handleFinishOnboarding = () => {
    setShowOnboarding(false)
    if (pathname !== '/') {
      navigate('/', { replace: true })
    }
  }

  return (
    <DesktopDeviceFrame>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <Header />

        <main className={cn('mx-auto w-full max-w-5xl flex-1 px-4 pt-18 pb-24 sm:px-6 sm:pt-20 md:pb-12')}>
          <Outlet />
        </main>

        <MobileTabBar />

        {showSplash ? <SplashScreen onComplete={() => setShowSplash(false)} /> : null}
        {!showSplash && showOnboarding ? (
          <OnboardingScreen onFinish={handleFinishOnboarding} />
        ) : null}
      </div>
    </DesktopDeviceFrame>
  )
}
