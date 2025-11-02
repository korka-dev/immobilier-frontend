"use client"

import { Button } from "@/components/ui/button"
import { User, Menu, X, Download } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"
import { AccountRequestModal } from "@/components/account-request-modal"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null)
  const [isInstalled, setIsInstalled] = useState(false)

  useEffect(() => {
    if (window.matchMedia("(display-mode: standalone)").matches) {
      setIsInstalled(true)
    }

    const handler = (e: Event) => {
      e.preventDefault()
      console.log("[v0] beforeinstallprompt event fired")
      setDeferredPrompt(e)
    }

    window.addEventListener("beforeinstallprompt", handler)

    window.addEventListener("appinstalled", () => {
      console.log("[v0] App installed")
      setIsInstalled(true)
      setDeferredPrompt(null)
    })

    return () => {
      window.removeEventListener("beforeinstallprompt", handler)
    }
  }, [])

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      console.log("[v0] No deferred prompt available")
      alert(
        "Pour installer l'application:\n\n" +
          "Sur Chrome/Edge: Menu (⋮) → Installer l'application\n" +
          "Sur Safari iOS: Partager → Sur l'écran d'accueil\n" +
          "Sur Firefox: Menu → Installer",
      )
      return
    }

    console.log("[v0] Showing install prompt")
    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice
    console.log("[v0] User choice:", outcome)

    if (outcome === "accepted") {
      setIsInstalled(true)
    }

    setDeferredPrompt(null)
  }

  const showInstallButton = !isInstalled

  return (
    <header className="w-full bg-white/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-3 sm:px-4 lg:px-6 py-2.5 sm:py-3 lg:py-4">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-1.5 sm:space-x-2 flex-shrink-0">
            <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-md overflow-hidden relative">
              <Image src="/logo-concept-2.jpg" alt="Logo SunuVilla" fill className="object-cover" />
            </div>
            <span className="font-bold text-base sm:text-lg lg:text-xl xl:text-2xl text-blue-600">SunuVilla</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-4 lg:space-x-6 xl:space-x-8">
            <Link href="/" className="text-foreground hover:text-primary transition-colors text-sm lg:text-base">
              Accueil
            </Link>
            <Link
              href="/nouveautes"
              className="text-foreground hover:text-primary transition-colors text-sm lg:text-base"
            >
              Nouveautés
            </Link>
            <Link href="#tarifs" className="text-foreground hover:text-primary transition-colors text-sm lg:text-base">
              Tarifs
            </Link>
            <Link
              href="/a-propos"
              className="text-foreground hover:text-primary transition-colors text-sm lg:text-base"
            >
              À propos
            </Link>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-1.5 sm:gap-2 lg:gap-3 flex-shrink-0">
            {showInstallButton && (
              <Button
                onClick={handleInstallClick}
                size="sm"
                variant="outline"
                className="hidden lg:flex items-center text-xs lg:text-sm border-blue-600 text-blue-600 hover:bg-blue-50 bg-transparent"
              >
                <Download className="w-3.5 h-3.5 lg:w-4 lg:h-4 mr-1.5" />
                <span className="hidden lg:inline">Télécharger App</span>
                <span className="lg:hidden">Télécharger App</span>
              </Button>
            )}

            <div className="hidden md:block">
              <AccountRequestModal />
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden p-1.5 sm:p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
            </Button>

            {/* Login Button */}
            <Link href="/login">
              <Button
                size="sm"
                className="bg-blue-600 hover:bg-blue-700 text-white border-0 shadow-md transition-all duration-200 hover:shadow-lg text-xs sm:text-sm lg:text-base px-2.5 sm:px-3 lg:px-4 py-1.5 sm:py-2"
              >
                <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5 mr-1 sm:mr-1.5 lg:mr-2" />
                <span className="hidden sm:inline">Se connecter</span>
                <span className="sm:hidden">Se connecter</span>
              </Button>
            </Link>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 sm:mt-4 pb-3 sm:pb-4 border-t border-border animate-in slide-in-from-top-2 duration-200">
            <nav className="flex flex-col space-y-3 sm:space-y-4 pt-3 sm:pt-4">
              <Link
                href="/"
                className="text-foreground hover:text-primary transition-colors text-sm sm:text-base py-2 px-2 rounded-md hover:bg-accent"
                onClick={() => setMobileMenuOpen(false)}
              >
                Accueil
              </Link>
              <Link
                href="/nouveautes"
                className="text-foreground hover:text-primary transition-colors text-sm sm:text-base py-2 px-2 rounded-md hover:bg-accent"
                onClick={() => setMobileMenuOpen(false)}
              >
                Nouveautés
              </Link>
              <Link
                href="#tarifs"
                className="text-foreground hover:text-primary transition-colors text-sm sm:text-base py-2 px-2 rounded-md hover:bg-accent"
                onClick={() => setMobileMenuOpen(false)}
              >
                Tarifs
              </Link>
              <Link
                href="/a-propos"
                className="text-foreground hover:text-primary transition-colors text-sm sm:text-base py-2 px-2 rounded-md hover:bg-accent"
                onClick={() => setMobileMenuOpen(false)}
              >
                À propos
              </Link>
              <div className="pt-2">
                <AccountRequestModal
                  trigger={
                    <Button size="sm" className="w-full justify-start bg-blue-600 hover:bg-blue-700 text-white">
                      Demander un compte
                    </Button>
                  }
                />
              </div>
              {showInstallButton && (
                <Button
                  onClick={() => {
                    handleInstallClick()
                    setMobileMenuOpen(false)
                  }}
                  size="sm"
                  variant="outline"
                  className="w-full justify-start text-sm sm:text-base border-blue-600 text-blue-600 hover:bg-blue-50"
                >
                  <Download className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                  Télécharger App
                </Button>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
