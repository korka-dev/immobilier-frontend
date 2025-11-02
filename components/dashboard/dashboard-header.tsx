"use client"

import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Bell, Plus, LogOut } from "lucide-react"
import { useRouter } from "next/navigation"
import { apiClient } from "@/lib/api"
import Link from "next/link"
import { MobileSidebar } from "./dashboard-sidebar"

interface DashboardHeaderProps {
  user?: {
    name: string
    email: string
    agence: string
  }
}

export function DashboardHeader({ user }: DashboardHeaderProps) {
  const router = useRouter()

  const handleLogout = () => {
    apiClient.clearToken()
    router.push("/")
  }

  return (
    <header className="bg-white border-b border-border px-3 sm:px-4 lg:px-6 py-3">
      <div className="flex items-center justify-between gap-2 sm:gap-3">
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0 min-w-0">
          <MobileSidebar />

          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden">
              <img src="/logo-concept-2.jpg" alt="Logo SunuVilla" className="w-full h-full object-cover" />
            </div>
          </Link>

          <div className="hidden sm:block h-6 w-px bg-border flex-shrink-0" />

          <h1 className="text-base sm:text-lg lg:text-xl font-semibold text-foreground truncate">Tableau de bord</h1>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 lg:gap-3">
          {/* Nouveau bien */}
          <Link href="/dashboard/posts/new" className="flex-shrink-0">
            <Button size="sm" className="bg-primary hover:bg-primary/90 h-8 sm:h-9">
              <Plus className="w-4 h-4 mr-1.5" />
              <span className="text-xs sm:text-sm">Nouveau bien</span>
            </Button>
          </Link>

          {/* Notifications - Caché sur très petit écran */}
          <Button variant="ghost" size="icon" className="hidden xs:flex h-8 w-8 sm:h-9 sm:w-9 flex-shrink-0">
            <Bell className="w-4 h-4" />
            <span className="sr-only">Notifications</span>
          </Button>

          {/* Avatar et infos utilisateur */}
          <Link
            href="/settings"
            className="flex items-center gap-2 cursor-pointer rounded-lg p-1 hover:bg-gray-100 transition flex-shrink-0"
          >
            <Avatar className="h-7 w-7 sm:h-8 sm:w-8">
              <AvatarFallback className="bg-primary text-primary-foreground text-xs sm:text-sm">
                {user
                  ? user.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)
                  : "U"}
              </AvatarFallback>
            </Avatar>
            <div className="hidden xl:flex flex-col min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{user ? user.name : "Utilisateur"}</p>
              <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
            </div>
          </Link>

          {/* Déconnexion - Caché sur mobile */}
          <Button variant="ghost" size="sm" onClick={handleLogout} className="hidden md:flex h-8 sm:h-9 flex-shrink-0">
            <LogOut className="w-4 h-4 sm:mr-1.5" />
            <span className="hidden lg:inline text-xs sm:text-sm">Déconnexion</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
