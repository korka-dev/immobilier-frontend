"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { apiClient } from "@/lib/api"
import { Eye, EyeOff, Loader2, ChevronLeft } from "lucide-react"
import Link from "next/link"

export function RegisterForm() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    agence: "",
    contact: "",
    password: "",
    confirmPassword: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)
  const router = useRouter()

  // Vérifie si les champs de la première étape sont remplis
  const isStep1Valid = () => {
    return (
      formData.name.trim() !== "" &&
      formData.email.trim() !== "" &&
      formData.agence.trim() !== "" &&
      formData.contact.trim() !== ""
    )
  }

  // Validation avant de passer à l’étape 2
  const handleNextStep = () => {
    if (!isStep1Valid()) {
      setError("Veuillez remplir tous les champs")
      return
    }

    // Vérifie si l'utilisateur a mis une virgule au lieu d'un point dans l'email
    if (formData.email.includes(",")) {
      setError("Erreur lors de la saisie de l'adresse e-mail. Veuillez vérifier votre email.")
      return
    }

    // Vérifie si l'email a un format valide
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      setError("Format de l'adresse e-mail invalide. Exemple : nom@example.com")
      return
    }

    // Si tout est bon
    setError("")
    setCurrentStep(2)
  }

  const handlePreviousStep = () => {
    setError("")
    setCurrentStep(1)
  }

  // Soumission finale (après vérification du mot de passe)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    if (formData.password !== formData.confirmPassword) {
      setError("Les mots de passe ne correspondent pas")
      setIsLoading(false)
      return
    }

    try {
      await apiClient.createUser({
        name: formData.name,
        email: formData.email,
        agence: formData.agence,
        contact: formData.contact,
        password: formData.password,
      })
      setSuccess(true)
      setTimeout(() => {
        router.push("/login")
      }, 2000)
    } catch (err) {
      setError("Une erreur est survenue lors de l'inscription. Veuillez réessayer.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  // Message de succès après inscription
  if (success) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardContent className="pt-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Inscription réussie !</h3>
            <p className="text-muted-foreground mb-4">
              Votre compte a été créé avec succès. Vous allez être redirigé vers la page de connexion.
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Formulaire principal
  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold">Inscription</CardTitle>
        <CardDescription>
          {currentStep === 1
            ? "Étape 1/2 : Informations personnelles"
            : "Étape 2/2 : Sécurité"}
        </CardDescription>
        <div className="flex gap-2 justify-center mt-4">
          <div className={`h-2 w-16 rounded-full ${currentStep === 1 ? "bg-primary" : "bg-primary"}`} />
          <div className={`h-2 w-16 rounded-full ${currentStep === 2 ? "bg-primary" : "bg-muted"}`} />
        </div>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {currentStep === 1 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="name">Nom complet</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Entrer votre nom complet"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Entrer votre email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={error.toLowerCase().includes("email") ? "border-red-500" : ""}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="agence">Agence</Label>
                <Input
                  id="agence"
                  name="agence"
                  placeholder="Entrer le nom de votre agence"
                  value={formData.agence}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact">Contact</Label>
                <div className="flex gap-2">
                  <div className="flex items-center justify-center px-3 py-2 bg-muted rounded-md border border-input text-sm font-medium">
                    +221
                  </div>
                  <Input
                    id="contact"
                    name="contact"
                    type="tel"
                    placeholder="Entrer le contact de votre agence"
                    value={formData.contact}
                    onChange={handleChange}
                    required
                    className="flex-1"
                  />
                </div>
              </div>

              <Button type="button" className="w-full" onClick={handleNextStep}>
                Continuer
              </Button>
            </>
          )}

          {currentStep === 2 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="password">Mot de passe</Label>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirmer le mot de passe</Label>
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handlePreviousStep}
                  className="w-full sm:w-auto flex-1"
                >
                  <ChevronLeft className="h-4 w-4 mr-2" />
                  Retour
                </Button>
                <Button type="submit" className="w-full sm:w-auto flex-1" disabled={isLoading}>
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  S'inscrire
                </Button>
              </div>
            </>
          )}

          <div className="text-center text-sm">
            <span className="text-muted-foreground">Déjà un compte ? </span>
            <Link href="/login" className="text-primary hover:underline">
              Se connecter
            </Link>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
