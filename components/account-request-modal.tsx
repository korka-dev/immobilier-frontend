"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { apiClient } from "@/lib/api"

interface AccountRequestModalProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  trigger?: React.ReactNode
}

export function AccountRequestModal({ open: externalOpen, onOpenChange, trigger }: AccountRequestModalProps) {
  const [internalOpen, setInternalOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    agency: "",
    contact: "",
  })

  const isOpen = externalOpen !== undefined ? externalOpen : internalOpen
  const setIsOpen = onOpenChange || setInternalOpen

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {

      const response = await apiClient.sendUserRequest({
        name: formData.fullName,
        email: formData.email,
        agence: formData.agency,
        contact: formData.contact,
      })


      toast({
        title: "Demande envoyée avec succès !",
        description:
          "Votre demande de compte a été reçue. Votre compte sera créé au plus tard dans 1 jour. Vous recevrez un email de confirmation.",
      })

      setIsOpen(false)
      setFormData({ fullName: "", email: "", agency: "", contact: "" })
    } catch (error) {
      toast({
        title: "Erreur",
        description:
          error instanceof Error
            ? error.message
            : "Une erreur est survenue lors de l'envoi de votre demande. Veuillez réessayer.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  if (trigger) {
    return (
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="text-xl md:text-2xl font-bold text-foreground">Demander un compte</DialogTitle>
            <DialogDescription className="text-sm md:text-base text-muted-foreground">
              Remplissez le formulaire ci-dessous pour demander un compte professionnel. Votre compte sera créé sous 1
              jour.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-sm font-medium">
                Nom complet <span className="text-destructive">*</span>
              </Label>
              <Input
                id="fullName"
                name="fullName"
                type="text"
                placeholder="Entrez votre nom complet"
                value={formData.fullName}
                onChange={handleChange}
                required
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Email <span className="text-destructive">*</span>
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="exemple@email.com"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="agency" className="text-sm font-medium">
                Agence
              </Label>
              <Input
                id="agency"
                name="agency"
                type="text"
                placeholder="Nom de votre agence (optionnel)"
                value={formData.agency}
                onChange={handleChange}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact" className="text-sm font-medium">
                Contact <span className="text-destructive">*</span>
              </Label>
              <Input
                id="contact"
                name="contact"
                type="tel"
                placeholder="Entrer votre contact"
                value={formData.contact}
                onChange={handleChange}
                required
                className="w-full"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsOpen(false)}
                className="flex-1"
                disabled={loading}
              >
                Annuler
              </Button>
              <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700" disabled={loading}>
                {loading ? "Envoi..." : "Envoyer la demande"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-xl md:text-2xl font-bold text-foreground">Demander un compte</DialogTitle>
          <DialogDescription className="text-sm md:text-base text-muted-foreground">
            Remplissez le formulaire ci-dessous pour demander un compte professionnel. Votre compte sera créé sous 1
            jour.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="fullName" className="text-sm font-medium">
              Nom complet <span className="text-destructive">*</span>
            </Label>
            <Input
              id="fullName"
              name="fullName"
              type="text"
              placeholder="Entrez votre nom complet"
              value={formData.fullName}
              onChange={handleChange}
              required
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium">
              Email <span className="text-destructive">*</span>
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="exemple@email.com"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="agency" className="text-sm font-medium">
              Agence
            </Label>
            <Input
              id="agency"
              name="agency"
              type="text"
              placeholder="Nom de votre agence (optionnel)"
              value={formData.agency}
              onChange={handleChange}
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="contact" className="text-sm font-medium">
              Contact <span className="text-destructive">*</span>
            </Label>
            <Input
              id="contact"
              name="contact"
              type="tel"
              placeholder="+221 77 123 45 67"
              value={formData.contact}
              onChange={handleChange}
              required
              className="w-full"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsOpen(false)}
              className="flex-1"
              disabled={loading}
            >
              Annuler
            </Button>
            <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700" disabled={loading}>
              {loading ? "Envoi..." : "Envoyer la demande"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
