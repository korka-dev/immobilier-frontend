"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { X } from "lucide-react"

export function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent")
    if (!consent) {
      setShowBanner(true)
    }
  }, [])

  const acceptCookies = () => {
    localStorage.setItem("cookie-consent", "accepted")
    setShowBanner(false)
  }

  const declineCookies = () => {
    localStorage.setItem("cookie-consent", "declined")
    setShowBanner(false)
  }

  if (!showBanner) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-3 sm:p-4 md:p-6">
      <Card className="max-w-4xl mx-auto p-4 sm:p-5 md:p-6 shadow-2xl border-2">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
          <div className="flex-1 pr-0 sm:pr-4">
            <h3 className="font-semibold text-sm sm:text-base md:text-lg mb-1 sm:mb-2">Nous utilisons des cookies</h3>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Nous utilisons des cookies pour améliorer votre expérience sur notre site. En continuant à naviguer, vous
              acceptez notre utilisation des cookies.
            </p>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Button
              onClick={declineCookies}
              variant="outline"
              size="sm"
              className="flex-1 sm:flex-none text-xs sm:text-sm bg-transparent"
            >
              Refuser
            </Button>
            <Button onClick={acceptCookies} size="sm" className="flex-1 sm:flex-none text-xs sm:text-sm">
              Accepter
            </Button>
            <Button onClick={declineCookies} variant="ghost" size="icon" className="h-8 w-8 sm:h-9 sm:w-9">
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}

