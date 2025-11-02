"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, LogOut } from "lucide-react"
import { apiClient, UserOut } from "@/lib/api"
import { useRouter } from "next/navigation"

export default function SettingsPage() {
  const router = useRouter()
  const [user, setUser] = useState<UserOut | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const token = localStorage.getItem("access_token")
    if (!token) {
      router.push("/login")
      return
    }
    loadUserProfile()
  }, [router])

  const loadUserProfile = async () => {
    try {
      setLoading(true)
      setError(null)
      const userData = await apiClient.getUserProfile()
      setUser(userData)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors du chargement du profil")
      if (err instanceof Error && err.message.includes("401")) {
        localStorage.removeItem("access_token")
        router.push("/login")
      }
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("access_token")
    router.push("/login")
  }

  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((w) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full"></div>
      </div>
    )
  }

  if (error && !user) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
        <div className="bg-white shadow-xl rounded-xl p-6 max-w-sm w-full text-center">
          <p className="text-red-600 font-medium mb-4">{error}</p>
          <button
            onClick={loadUserProfile}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Réessayer
          </button>
        </div>
      </div>
    )
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header avec hero */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white pb-20 relative">
        <div className="container mx-auto px-4 py-6 flex items-center">
          <button
            onClick={() => router.push("/dashboard")}
            className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h1 className="ml-3 text-lg font-semibold">Paramètres</h1>
        </div>

        {/* Avatar en surimpression */}
        <div className="absolute left-1/2 transform -translate-x-1/2 bottom-[-40px]">
          <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center shadow-lg border-4 border-white">
            <span className="text-3xl font-bold text-blue-600">{getInitials(user.name)}</span>
          </div>
        </div>
      </div>

      {/* Contenu */}
      <main className="flex-1 container mx-auto px-4 mt-16">
        <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-lg p-6 space-y-6">
          <InfoRow label="Nom" value={user.name} />
          <InfoRow label="Email" value={user.email} />
          <InfoRow label="Téléphone" value={user.contact ?? "Non renseigné"} />
          <InfoRow label="Statut" value="Actif" badgeColor="green" />
          <InfoRow label="Type de compte" value="Agent Immobilier" />
          <InfoRow label="Agence" value={user.agence} />

          {/* Note */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-800">
            <span className="font-semibold">Note :</span> Pour modifier vos informations, contactez
            l’administrateur.
          </div>

          {/* Bouton logout */}
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 bg-red-600 text-white px-4 py-3 rounded-xl hover:bg-red-700 transition font-medium shadow"
          >
            <LogOut className="w-5 h-5" />
            Déconnexion
          </button>

          {/* Version */}
          <p className="text-xs text-gray-400 text-center">Version : 1.0</p>
        </div>
      </main>
    </div>
  )
}

function InfoRow({
  label,
  value,
  badgeColor,
}: {
  label: string
  value: string
  badgeColor?: "green" | "blue"
}) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-sm text-gray-500">{label}</span>
      {badgeColor ? (
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            badgeColor === "green"
              ? "bg-green-100 text-green-700"
              : "bg-blue-100 text-blue-700"
          }`}
        >
          {value}
        </span>
      ) : (
        <span className="text-sm font-medium text-gray-900">{value}</span>
      )}
    </div>
  )
}
