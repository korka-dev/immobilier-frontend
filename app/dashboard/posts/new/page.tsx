"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { apiClient, type PropertyCreate } from "@/lib/api"
import { ImageUploader } from "@/components/image-uploader"
import { ChevronLeft, ChevronRight, Check, ArrowLeft } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"

const PROPERTY_TYPES = ["Appartement", "Maison", "Villa", "Studio", "Duplex", "Terrain", "Bureau", "Commerce"]

export default function CreatePropertyPage() {
  const { toast } = useToast()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)
  const totalSteps = 3

  const [formData, setFormData] = useState<PropertyCreate>({
    title: "",
    price: 0,
    type: "",
    localisation: "",
    adresse_complet: "",
    description: "",
    surface: 0,
    chambres: 0,
    salle_de_bain: 0,
    equipement: [],
    images: [],
  })

  const isTerrain = formData.type === "Terrain"

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        if (
          !formData.title ||
          !formData.price ||
          !formData.type ||
          !formData.localisation ||
          !formData.adresse_complet
        ) {
          toast({
            title: "Champs manquants",
            description: "Veuillez remplir tous les champs de l'étape 1",
            variant: "destructive",
          })
          return false
        }
        return true
      case 2:
        if (isTerrain) {
          if (!formData.description || !formData.surface) {
            toast({
              title: "Champs manquants",
              description: "Veuillez remplir la description et la surface",
              variant: "destructive",
            })
            return false
          }
        } else {
          if (
            !formData.description ||
            !formData.surface ||
            !formData.chambres ||
            !formData.salle_de_bain ||
            formData.equipement.length === 0
          ) {
            toast({
              title: "Champs manquants",
              description: "Veuillez remplir tous les champs de l'étape 2",
              variant: "destructive",
            })
            return false
          }
        }
        return true
      case 3:
        if (formData.images.length === 0) {
          toast({
            title: "Images manquantes",
            description: "Veuillez ajouter au moins une image",
            variant: "destructive",
          })
          return false
        }
        return true
      default:
        return true
    }
  }

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, totalSteps))
    }
  }

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateStep(3)) {
      return
    }

    setIsLoading(true)

    try {
      const dataToSend = {
        ...formData,
        chambres: isTerrain ? 0 : formData.chambres,
        salle_de_bain: isTerrain ? 0 : formData.salle_de_bain,
        equipement: isTerrain ? [] : formData.equipement,
      }

      await apiClient.createProperty(dataToSend)

      toast({
        title: "Succès!",
        description: "La propriété a été créée avec succès",
      })

      router.push("/dashboard/posts")
    } catch (error) {
      console.error("[v0] Error creating property:", error)
      toast({
        title: "Erreur",
        description: error instanceof Error ? error.message : "Une erreur est survenue",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleEquipementChange = (value: string) => {
    const equipementArray = value
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item !== "")
    setFormData({ ...formData, equipement: equipementArray })
  }

  return (
    <div className="container mx-auto py-4 md:py-8 px-4 max-w-3xl">
      <div className="mb-6">
        <Link href="/dashboard/posts">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl md:text-2xl">Créer une nouvelle propriété</CardTitle>
          <CardDescription>
            Étape {currentStep} sur {totalSteps}
          </CardDescription>

          <div className="flex gap-2 mt-4">
            {[1, 2, 3].map((step) => (
              <div
                key={step}
                className={`flex-1 h-2 rounded-full transition-colors ${
                  step < currentStep ? "bg-blue-600" : step === currentStep ? "bg-blue-400" : "bg-muted"
                }`}
              />
            ))}
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {currentStep === 1 && (
              <div className="space-y-4 animate-in fade-in-50 duration-300">
                <h3 className="text-lg font-semibold">Informations de base</h3>

                <div className="space-y-2">
                  <Label htmlFor="title">Titre *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Entrer votre titre"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="price">Prix (CFA) *</Label>
                    <Input
                      id="price"
                      type="number"
                      value={formData.price || ""}
                      onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                      placeholder="Entrer votre prix"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="type">Type *</Label>
                    <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                      <SelectTrigger id="type">
                        <SelectValue placeholder="Sélectionner votre type" />
                      </SelectTrigger>
                      <SelectContent>
                        {PROPERTY_TYPES.map((type) => (
                          <SelectItem key={type} value={type}>
                            {type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="localisation">Localisation *</Label>
                  <Input
                    id="localisation"
                    value={formData.localisation}
                    onChange={(e) => setFormData({ ...formData, localisation: e.target.value })}
                    placeholder="Entrer votre localisation"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="adresse_complet">Adresse complète *</Label>
                  <Input
                    id="adresse_complet"
                    value={formData.adresse_complet}
                    onChange={(e) => setFormData({ ...formData, adresse_complet: e.target.value })}
                    placeholder="Entrer votre adresse complète"
                  />
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-4 animate-in fade-in-50 duration-300">
                <h3 className="text-lg font-semibold">Détails de la propriété</h3>

                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Entrer votre description"
                    rows={4}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="surface">Surface (m²) *</Label>
                  <Input
                    id="surface"
                    type="number"
                    value={formData.surface || ""}
                    onChange={(e) => setFormData({ ...formData, surface: Number(e.target.value) })}
                    placeholder="Entrer votre surface"
                  />
                </div>

                {!isTerrain && (
                  <>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <Label htmlFor="chambres">Chambres *</Label>
                        <Input
                          id="chambres"
                          type="number"
                          value={formData.chambres || ""}
                          onChange={(e) => setFormData({ ...formData, chambres: Number(e.target.value) })}
                          placeholder="Entrer le nombre de chambres"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="salle_de_bain">Salles de bain *</Label>
                        <Input
                          id="salle_de_bain"
                          type="number"
                          value={formData.salle_de_bain || ""}
                          onChange={(e) => setFormData({ ...formData, salle_de_bain: Number(e.target.value) })}
                          placeholder="Entrer le nombre de salles de bain"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="equipement">Équipements * (séparés par des virgules)</Label>
                      <Input
                        id="equipement"
                        value={formData.equipement.join(", ")}
                        onChange={(e) => handleEquipementChange(e.target.value)}
                        placeholder="Entrer vos équipements"
                      />
                      <p className="text-sm text-muted-foreground">
                        {formData.equipement.length} équipement(s) ajouté(s)
                      </p>
                    </div>
                  </>
                )}

                {isTerrain && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-sm text-blue-800">
                      Pour un terrain, les informations sur les chambres, salles de bain et équipements ne sont pas
                      nécessaires.
                    </p>
                  </div>
                )}
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-4 animate-in fade-in-50 duration-300">
                <h3 className="text-lg font-semibold">Photos de la propriété</h3>
                <ImageUploader
                  images={formData.images}
                  onImagesChange={(images) => setFormData({ ...formData, images })}
                />
              </div>
            )}

            <div className="flex gap-3 pt-4">
              {currentStep > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={prevStep}
                  className="flex-1 border-blue-600 text-blue-600 hover:bg-blue-50 bg-transparent"
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Précédent
                </Button>
              )}

              {currentStep < totalSteps ? (
                <Button type="button" onClick={nextStep} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white">
                  Suivant
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white" disabled={isLoading}>
                  {isLoading ? (
                    "Création en cours..."
                  ) : (
                    <>
                      <Check className="w-4 h-4 mr-2" />
                      Créer la propriété
                    </>
                  )}
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
