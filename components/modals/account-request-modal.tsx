"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"

interface AccountRequestModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  accountType: "particulier" | "agence" | null
  paymentMethod: "wave" | "orange" | null
}

export function AccountRequestModal({ open, onOpenChange, accountType, paymentMethod }: AccountRequestModalProps) {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    adresse: "",
    nomAgence: "",
    description: "",
  })

  const isFreeAccount = !accountType && !paymentMethod

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // TODO: Envoyer la demande au backend
      console.log("[v0] Account request data:", {
        ...formData,
        accountType: isFreeAccount ? "gratuit" : accountType,
        paymentMethod,
      })

      // Simuler un délai
      await new Promise((resolve) => setTimeout(resolve, 1000))

      toast({
        title: "Demande envoyée !",
        description: isFreeAccount
          ? "Votre demande de compte gratuit a été envoyée avec succès. Nous vous contactons sous peu."
          : "Votre demande de compte Pro a été envoyée avec succès. Nous vous contactons sous peu.",
      })

      onOpenChange(false)
      setFormData({
        nom: "",
        prenom: "",
        email: "",
        telephone: "",
        adresse: "",
        nomAgence: "",
        description: "",
      })
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de l'envoi de votre demande.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl md:text-2xl">
            {isFreeAccount ? "Demande de compte gratuit" : "Demande de compte Pro"}
          </DialogTitle>
          <DialogDescription>
            {isFreeAccount
              ? "Remplissez ce formulaire pour créer votre compte gratuit et accéder à la plateforme"
              : `Remplissez ce formulaire pour finaliser votre demande de compte ${
                  accountType === "particulier" ? "Particulier" : "Agence"
                }`}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nom">Nom *</Label>
              <Input
                id="nom"
                value={formData.nom}
                onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="prenom">Prénom *</Label>
              <Input
                id="prenom"
                value={formData.prenom}
                onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="telephone">Téléphone *</Label>
            <Input
              id="telephone"
              type="tel"
              value={formData.telephone}
              onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="adresse">Adresse *</Label>
            <Input
              id="adresse"
              value={formData.adresse}
              onChange={(e) => setFormData({ ...formData, adresse: e.target.value })}
              required
            />
          </div>

          {accountType === "agence" && (
            <>
              <div className="space-y-2">
                <Label htmlFor="nomAgence">Nom de l'agence *</Label>
                <Input
                  id="nomAgence"
                  value={formData.nomAgence}
                  onChange={(e) => setFormData({ ...formData, nomAgence: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description de l'agence</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  placeholder="Décrivez brièvement votre agence..."
                />
              </div>
            </>
          )}

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Annuler
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Envoi en cours..." : "Envoyer la demande"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
