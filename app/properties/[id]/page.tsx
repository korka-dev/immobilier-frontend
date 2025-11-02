"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  MapPin,
  Home,
  Bed,
  Bath,
  Square,
  ArrowLeft,
  Calendar,
  User,
  Phone,
  Mail,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { apiClient } from "@/lib/api"

// Interface pour la réponse complète de l'API
interface PropertyOwner {
  name: string
  email: string
  agence: string
  contact: string
}

interface PropertyDetails {
  id: string
  title: string
  price: number
  type: string
  localisation: string
  adresse_complet: string
  description: string
  surface: number
  chambres: number
  salle_de_bain: number
  equipement: string[]
  images: string[]  // URLs complètes depuis l'API
  status: string
  created_at: string
  owner?: PropertyOwner
}

export default function PropertyDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const [property, setProperty] = useState<PropertyDetails | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const propertyId = Array.isArray(params.id) ? params.id[0] : params.id

  useEffect(() => {
    const fetchProperty = async () => {
      if (!propertyId || propertyId === "undefined") {
        setError("ID de propriété invalide")
        setIsLoading(false)
        return
      }

      setIsLoading(true)
      setError(null)

      try {
        const data = await apiClient.getProperty(propertyId)
        setProperty(data as PropertyDetails)
      } catch (error) {
        console.error("[PropertyDetails] Erreur:", error)
        setError("Erreur lors du chargement de la propriété. Veuillez réessayer.")
      } finally {
        setIsLoading(false)
      }
    }

    fetchProperty()
  }, [propertyId])

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "XOF",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price)

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })

  const nextImage = () => {
    if (property?.images && property.images.length > 1) {
      setCurrentImageIndex((prev) => (prev === property.images.length - 1 ? 0 : prev + 1))
    }
  }

  const prevImage = () => {
    if (property?.images && property.images.length > 1) {
      setCurrentImageIndex((prev) => (prev === 0 ? property.images.length - 1 : prev - 1))
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
        <span className="ml-3 text-lg">Chargement des détails...</span>
      </div>
    )
  }

  if (error || !property) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <Card className="border-red-200 bg-red-50">
            <CardContent className="p-6 text-center">
              <p className="text-red-600 mb-4">{error || "Propriété non trouvée"}</p>
              <Button onClick={() => router.back()}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Retour
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  const imageUrls = property.images || []

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <Button variant="ghost" onClick={() => router.back()} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Retour
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Images et détails */}
          <div className="lg:col-span-2 space-y-6">
            {/* Galerie */}
            <Card>
              <CardContent className="p-0">
                <div className="relative aspect-video bg-gray-200 rounded-t-lg overflow-hidden">
                  {imageUrls.length > 0 ? (
                    <>
                      <img
                        src={imageUrls[currentImageIndex]}
                        alt={`${property.title} - Image ${currentImageIndex + 1}`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.onerror = null
                          e.currentTarget.src = "/placeholder.svg"
                        }}
                      />
                      {imageUrls.length > 1 && (
                        <>
                          <Button
                            variant="secondary"
                            size="icon"
                            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white"
                            onClick={prevImage}
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="secondary"
                            size="icon"
                            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white"
                            onClick={nextImage}
                          >
                            <ChevronRight className="w-4 h-4" />
                          </Button>
                          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                            {currentImageIndex + 1} / {imageUrls.length}
                          </div>
                        </>
                      )}
                    </>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Home className="w-16 h-16 text-gray-400" />
                    </div>
                  )}
                  <Badge className="absolute top-4 left-4 bg-blue-600 text-white">{property.type}</Badge>
                  <Badge className="absolute top-4 right-4" variant={property.status === "en cours" ? "default" : "secondary"}>
                    {property.status}
                  </Badge>
                </div>

                {/* Miniatures */}
                {imageUrls.length > 1 && (
                  <div className="p-4 flex gap-2 overflow-x-auto">
                    {imageUrls.map((url, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                          index === currentImageIndex ? "border-blue-600 scale-105" : "border-gray-200 hover:border-gray-400"
                        }`}
                      >
                        <img
                          src={url}
                          alt={`Miniature ${index + 1}`}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.onerror = null
                            e.currentTarget.src = "/placeholder.svg"
                          }}
                        />
                      </button>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Informations détaillées */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">{property.title}</CardTitle>
                <div className="flex items-center text-gray-600">
                  <MapPin className="w-5 h-5 mr-2" />
                  <span>{property.adresse_complet}</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-3xl font-bold text-blue-600">{formatPrice(property.price)}</div>

                <Separator />

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="flex items-center space-x-2">
                    <Square className="w-5 h-5 text-gray-500" />
                    <div>
                      <p className="text-sm text-gray-500">Surface</p>
                      <p className="font-semibold">{property.surface} m²</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Bed className="w-5 h-5 text-gray-500" />
                    <div>
                      <p className="text-sm text-gray-500">Chambres</p>
                      <p className="font-semibold">{property.chambres}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Bath className="w-5 h-5 text-gray-500" />
                    <div>
                      <p className="text-sm text-gray-500">Salles de bain</p>
                      <p className="font-semibold">{property.salle_de_bain}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Home className="w-5 h-5 text-gray-500" />
                    <div>
                      <p className="text-sm text-gray-500">Type</p>
                      <p className="font-semibold">{property.type}</p>
                    </div>
                  </div>
                </div>

                <Separator />

                {property.description && (
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Description</h3>
                    <p className="text-gray-700 leading-relaxed whitespace-pre-line">{property.description}</p>
                  </div>
                )}

                {property.equipement && property.equipement.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Équipements</h3>
                    <div className="flex flex-wrap gap-2">
                      {property.equipement.map((equip, index) => (
                        <Badge key={index} variant="outline" className="capitalize">
                          {equip}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                <Separator />

                <div className="flex items-center text-sm text-gray-500">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span>Publié le {formatDate(property.created_at)}</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Informations de contact */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="w-5 h-5 mr-2" />
                  Informations de contact
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {property.owner ? (
                  <>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-gray-500">Nom</p>
                        <p className="font-semibold text-lg">{property.owner.name}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Agence</p>
                        <p className="font-semibold">{property.owner.agence}</p>
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-3">
                      <Button className="w-full" size="lg" asChild>
                        <a href={`tel:${property.owner.contact}`}>
                          <Phone className="w-4 h-4 mr-2" />
                          {property.owner.contact}
                        </a>
                      </Button>
                      <Button variant="outline" className="w-full" size="lg" asChild>
                        <a href={`mailto:${property.owner.email}`}>
                          <Mail className="w-4 h-4 mr-2" />
                          Envoyer un email
                        </a>
                      </Button>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-4">
                    <p className="text-sm text-gray-500">Informations du propriétaire non disponibles</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Informations supplémentaires</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-500">Localisation</span>
                  <span className="font-medium">{property.localisation}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Type de bien</span>
                  <span className="font-medium">{property.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Statut</span>
                  <Badge variant={property.status === "en cours" ? "default" : "secondary"}>
                    {property.status}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
