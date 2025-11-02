"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import type { PropertyCreate, PropertyOut, PropertyUpdate } from "@/lib/api"
import { Loader2, Upload, X, AlertCircle, ChevronRight, ChevronLeft, Home, MapPin, Info, ImageIcon } from "lucide-react"

interface PostFormProps {
  post?: PropertyOut
  onSubmit: (data: PropertyCreate | PropertyUpdate) => Promise<void>
  isLoading?: boolean
  error?: string
}

export function PostForm({ post, onSubmit, isLoading, error }: PostFormProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const totalSteps = 4

  const [formData, setFormData] = useState({
    title: post?.title || "",
    description: post?.description || "",
    price: post?.price?.toString() || "",
    localisation: post?.localisation || "",
    adresse_complet: post?.adresse_complet || "",
    type: post?.type || "",
    surface: post?.surface?.toString() || "",
    chambres: post?.chambres?.toString() || "",
    salle_de_bain: post?.salle_de_bain?.toString() || "",
    equipement: Array.isArray(post?.equipement) ? post.equipement.join(", ") : post?.equipement || "",
    status: post?.status || "en cours",
  })

  const [selectedImages, setSelectedImages] = useState<File[]>([])
  const [validationError, setValidationError] = useState<string>("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setValidationError("")

    if (!post && selectedImages.length === 0) {
      setValidationError("Veuillez ajouter au moins une image")
      setCurrentStep(4)
      return
    }

    const price = Number.parseFloat(formData.price)
    const surface = Number.parseFloat(formData.surface)
    const chambres = Number.parseInt(formData.chambres)
    const salleDeBain = Number.parseInt(formData.salle_de_bain)

    if (isNaN(price) || price <= 0) {
      setValidationError("Le prix doit être un nombre positif")
      setCurrentStep(1)
      return
    }

    if (isNaN(surface) || surface <= 0) {
      setValidationError("La surface doit être un nombre positif")
      setCurrentStep(2)
      return
    }

    const data: PropertyCreate = {
      title: formData.title,
      description: formData.description,
      price,
      localisation: formData.localisation,
      adresse_complet: formData.adresse_complet,
      type: formData.type,
      surface,
      chambres,
      salle_de_bain: salleDeBain,
      equipement: formData.equipement
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      images: selectedImages.length > 0
        ? selectedImages.map((file) => file.name)
        : [],
    }

    try {
      await onSubmit(data)
    } catch (err) {
      console.error("Erreur lors de la soumission:", err)
    }
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (validationError) {
      setValidationError("")
    }
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files)

      const validFiles = files.filter((file) => {
        const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/gif", "image/webp"]
        return validTypes.includes(file.type)
      })

      if (validFiles.length !== files.length) {
        setValidationError("Certains fichiers ont été ignorés. Formats acceptés: JPG, PNG, GIF, WEBP")
      }

      setSelectedImages(validFiles)

      if (validFiles.length > 0 && validationError.includes("image")) {
        setValidationError("")
      }
    }
  }

  const removeImage = (index: number) => {
    setSelectedImages((prev) => prev.filter((_, i) => i !== index))
  }

  const validateStep = (step: number): boolean => {
    setValidationError("")

    switch (step) {
      case 1:
        if (!formData.title.trim()) {
          setValidationError("Le titre est requis")
          return false
        }
        if (!formData.type) {
          setValidationError("Veuillez sélectionner un type de propriété")
          return false
        }
        if (!formData.price || Number.parseFloat(formData.price) <= 0) {
          setValidationError("Le prix doit être un nombre positif")
          return false
        }
        return true

      case 2:
        if (!formData.localisation.trim()) {
          setValidationError("La localisation est requise")
          return false
        }
        if (!formData.adresse_complet.trim()) {
          setValidationError("L'adresse complète est requise")
          return false
        }
        return true

      case 3:
        if (!formData.surface || Number.parseFloat(formData.surface) <= 0) {
          setValidationError("La surface doit être un nombre positif")
          return false
        }
        if (!formData.chambres || Number.parseInt(formData.chambres) < 0) {
          setValidationError("Le nombre de chambres doit être un nombre entier positif")
          return false
        }
        if (!formData.salle_de_bain || Number.parseInt(formData.salle_de_bain) < 0) {
          setValidationError("Le nombre de salles de bain doit être un nombre entier positif")
          return false
        }
        if (!formData.equipement.trim()) {
          setValidationError("Veuillez ajouter au moins un équipement")
          return false
        }
        if (!formData.description.trim()) {
          setValidationError("La description est requise")
          return false
        }
        return true

      case 4:
        if (!post && selectedImages.length === 0) {
          setValidationError("Veuillez ajouter au moins une image")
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
    setValidationError("")
  }

  const getStepIcon = (step: number) => {
    switch (step) {
      case 1:
        return <Home className="h-4 w-4 sm:h-5 sm:w-5" />
      case 2:
        return <MapPin className="h-4 w-4 sm:h-5 sm:w-5" />
      case 3:
        return <Info className="h-4 w-4 sm:h-5 sm:w-5" />
      case 4:
        return <ImageIcon className="h-4 w-4 sm:h-5 sm:w-5" />
      default:
        return null
    }
  }

  const getStepTitle = (step: number) => {
    switch (step) {
      case 1:
        return "Informations de base"
      case 2:
        return "Localisation"
      case 3:
        return "Détails du bien"
      case 4:
        return "Photos"
      default:
        return ""
    }
  }

  const progress = (currentStep / totalSteps) * 100

  return (
    <Card className="w-full">
      <CardHeader className="space-y-3 sm:space-y-4">
        <div>
          <CardTitle className="text-lg sm:text-xl lg:text-2xl">
            {post ? "Modifier le bien" : "Ajouter un nouveau bien"}
          </CardTitle>
          <CardDescription className="text-xs sm:text-sm mt-1.5">
            Étape {currentStep} sur {totalSteps}: {getStepTitle(currentStep)}
          </CardDescription>
        </div>
        <Progress value={progress} className="h-2" />

        <div className="flex justify-between gap-1 sm:gap-2">
          {[1, 2, 3, 4].map((step) => (
            <div
              key={step}
              className={`flex flex-col sm:flex-row items-center gap-1 sm:gap-2 flex-1 ${
                step === currentStep
                  ? "text-primary font-semibold"
                  : step < currentStep
                    ? "text-green-600"
                    : "text-muted-foreground"
              }`}
            >
              <div
                className={`flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 flex-shrink-0 ${
                  step === currentStep
                    ? "border-primary bg-primary/10"
                    : step < currentStep
                      ? "border-green-600 bg-green-50"
                      : "border-muted-foreground/30"
                }`}
              >
                {getStepIcon(step)}
              </div>
              <span className="hidden lg:inline text-sm">{getStepTitle(step)}</span>
              <span className="lg:hidden text-[10px] sm:text-xs text-center leading-tight">{step}</span>
            </div>
          ))}
        </div>
      </CardHeader>

      <CardContent className="px-3 sm:px-6">
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
          {(error || validationError) && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription className="text-xs sm:text-sm">{error || validationError}</AlertDescription>
            </Alert>
          )}

          {/* Étape 1: Informations de base */}
          {currentStep === 1 && (
            <div className="space-y-4 sm:space-y-6 animate-in fade-in-50 duration-300">
              <div className="space-y-2">
                <Label htmlFor="title" className="text-sm sm:text-base">
                  Titre de l'annonce <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => handleChange("title", e.target.value)}
                  placeholder="Ex: Appartement 3 pièces avec balcon"
                  required
                  className="text-sm sm:text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="type" className="text-sm sm:text-base">
                  Type de propriété <span className="text-red-500">*</span>
                </Label>
                <Select value={formData.type} onValueChange={(value) => handleChange("type", value)}>
                  <SelectTrigger className="text-sm sm:text-base">
                    <SelectValue placeholder="Sélectionner un type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="appartement">Appartement</SelectItem>
                    <SelectItem value="maison">Maison</SelectItem>
                    <SelectItem value="studio">Studio</SelectItem>
                    <SelectItem value="loft">Loft</SelectItem>
                    <SelectItem value="duplex">Duplex</SelectItem>
                    <SelectItem value="villa">Villa</SelectItem>
                    <SelectItem value="terrain">Terrain</SelectItem>
                    <SelectItem value="commercial">Local commercial</SelectItem>
                    <SelectItem value="bureau">Bureau</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="price" className="text-sm sm:text-base">
                  Prix (CFA) <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.price}
                  onChange={(e) => handleChange("price", e.target.value)}
                  placeholder="250000"
                  required
                  className="text-sm sm:text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="status" className="text-sm sm:text-base">
                  Statut
                </Label>
                <Select value={formData.status} onValueChange={(value) => handleChange("status", value)}>
                  <SelectTrigger className="text-sm sm:text-base">
                    <SelectValue placeholder="Sélectionner un statut" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en cours">En cours</SelectItem>
                    <SelectItem value="vendu">Vendu</SelectItem>
                    <SelectItem value="loué">Loué</SelectItem>
                    <SelectItem value="retiré">Retiré</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          {/* Étape 2: Localisation */}
          {currentStep === 2 && (
            <div className="space-y-4 sm:space-y-6 animate-in fade-in-50 duration-300">
              <div className="space-y-2">
                <Label htmlFor="localisation" className="text-sm sm:text-base">
                  Localisation <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="localisation"
                  value={formData.localisation}
                  onChange={(e) => handleChange("localisation", e.target.value)}
                  placeholder="Dakar, Sénégal"
                  required
                  className="text-sm sm:text-base"
                />
                <p className="text-xs sm:text-sm text-muted-foreground">Ville et pays de la propriété</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="adresse_complet" className="text-sm sm:text-base">
                  Adresse complète <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="adresse_complet"
                  value={formData.adresse_complet}
                  onChange={(e) => handleChange("adresse_complet", e.target.value)}
                  placeholder="123 Rue de la République, Dakar, Sénégal"
                  required
                  className="text-sm sm:text-base"
                />
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Adresse exacte avec numéro de rue, quartier, etc.
                </p>
              </div>
            </div>
          )}

          {/* Étape 3: Détails */}
          {currentStep === 3 && (
            <div className="space-y-4 sm:space-y-6 animate-in fade-in-50 duration-300">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
                <div className="space-y-2">
                  <Label htmlFor="surface" className="text-sm sm:text-base">
                    Surface (m²) <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="surface"
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.surface}
                    onChange={(e) => handleChange("surface", e.target.value)}
                    placeholder="75"
                    required
                    className="text-sm sm:text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="chambres" className="text-sm sm:text-base">
                    Chambres <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="chambres"
                    type="number"
                    min="0"
                    value={formData.chambres}
                    onChange={(e) => handleChange("chambres", e.target.value)}
                    placeholder="3"
                    required
                    className="text-sm sm:text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="salle_de_bain" className="text-sm sm:text-base">
                    Salles de bain <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="salle_de_bain"
                    type="number"
                    min="0"
                    value={formData.salle_de_bain}
                    onChange={(e) => handleChange("salle_de_bain", e.target.value)}
                    placeholder="1"
                    required
                    className="text-sm sm:text-base"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="equipement" className="text-sm sm:text-base">
                  Équipements <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="equipement"
                  value={formData.equipement}
                  onChange={(e) => handleChange("equipement", e.target.value)}
                  placeholder="Balcon, Parking, Ascenseur, Cave"
                  required
                  className="text-sm sm:text-base"
                />
                <p className="text-xs sm:text-sm text-muted-foreground">Séparez les équipements par des virgules</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="text-sm sm:text-base">
                  Description <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleChange("description", e.target.value)}
                  placeholder="Décrivez votre bien immobilier en détail..."
                  rows={6}
                  required
                  className="text-sm sm:text-base resize-none"
                />
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Décrivez les points forts, l'état, l'environnement, etc.
                </p>
              </div>
            </div>
          )}

          {/* Étape 4: Images */}
          {currentStep === 4 && (
            <div className="space-y-4 sm:space-y-6 animate-in fade-in-50 duration-300">
              <div className="space-y-2">
                <Label htmlFor="images" className="text-sm sm:text-base">
                  Images {!post && <span className="text-red-500">*</span>}
                </Label>
                <div className="border-2 border-dashed border-border rounded-lg p-4 sm:p-6 lg:p-8 hover:border-primary/50 transition-colors">
                  <div className="text-center">
                    <Upload className="mx-auto h-12 w-12 sm:h-14 sm:w-14 lg:h-16 lg:w-16 text-muted-foreground mb-3 sm:mb-4" />
                    <div>
                      <label htmlFor="images" className="cursor-pointer">
                        <span className="text-sm sm:text-base font-medium text-foreground">
                          Cliquez pour ajouter des images
                        </span>
                        <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-muted-foreground">
                          Formats acceptés: JPG, PNG, GIF, WEBP
                        </p>
                        <p className="mt-1 text-[10px] sm:text-xs text-muted-foreground">
                          {!post && "Au moins une image est requise"}
                        </p>
                        <input
                          id="images"
                          type="file"
                          multiple
                          accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
                          className="hidden"
                          onChange={handleImageChange}
                        />
                      </label>
                    </div>
                  </div>
                </div>

                {selectedImages.length > 0 && (
                  <div className="mt-4 sm:mt-6">
                    <p className="text-xs sm:text-sm font-medium text-foreground mb-2 sm:mb-3">
                      {selectedImages.length} image(s) sélectionnée(s):
                    </p>
                    <div className="grid grid-cols-1 gap-2 sm:gap-3">
                      {selectedImages.map((file, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-2.5 sm:p-3 bg-muted rounded-lg border"
                        >
                          <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded flex items-center justify-center flex-shrink-0">
                              <ImageIcon className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs sm:text-sm font-medium text-foreground truncate">{file.name}</p>
                              <p className="text-[10px] sm:text-xs text-muted-foreground">
                                {(file.size / 1024).toFixed(2)} KB
                              </p>
                            </div>
                          </div>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => removeImage(index)}
                            className="hover:bg-destructive/10 hover:text-destructive flex-shrink-0 ml-2 h-8 w-8 p-0"
                          >
                            <X className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="flex flex-col-reverse sm:flex-row justify-between gap-2 sm:gap-3 pt-4 sm:pt-6 border-t">
            <Button
              type="button"
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 1 || isLoading}
              className="w-full sm:w-auto text-sm bg-transparent"
            >
              <ChevronLeft className="mr-1.5 sm:mr-2 h-3.5 w-3.5 sm:h-4 sm:w-4" />
              Précédent
            </Button>

            {currentStep < totalSteps ? (
              <Button type="button" onClick={nextStep} disabled={isLoading} className="w-full sm:w-auto text-sm">
                Suivant
                <ChevronRight className="ml-1.5 sm:ml-2 h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </Button>
            ) : (
              <Button type="submit" disabled={isLoading} className="w-full sm:w-auto text-sm">
                {isLoading && <Loader2 className="mr-1.5 sm:mr-2 h-3.5 w-3.5 sm:h-4 sm:w-4 animate-spin" />}
                {post ? "Mettre à jour" : "Créer l'annonce"}
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
