"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { apiClient, getImageUrl, type PropertyOut } from "@/lib/api"
import { ArrowLeft, Edit, Trash2, MapPin, Home, Bed, Bath, Calendar, ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"

export default function PropertyDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [property, setProperty] = useState<PropertyOut | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const propertyData = await apiClient.getProperty(params.id as string)
        setProperty(propertyData)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erreur lors du chargement")
      } finally {
        setIsLoading(false)
      }
    }

    if (params.id) {
      fetchProperty()
    }
  }, [params.id])

  const handleDelete = async () => {
    if (!property) return

    if (confirm("Êtes-vous sûr de vouloir supprimer ce bien ?")) {
      try {
        await apiClient.deleteProperty(property.id)
        router.push("/")
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erreur lors de la suppression")
      }
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-FR").format(price) + " CFA"
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const nextImage = () => {
    if (property && property.images.length > 0) {
      setCurrentImageIndex((prev) => (prev + 1) % property.images.length)
    }
  }

  const prevImage = () => {
    if (property && property.images.length > 0) {
      setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background p-4 md:p-8">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" disabled>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour
            </Button>
          </div>
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-muted rounded w-1/3"></div>
            <div className="h-64 bg-muted rounded"></div>
            <div className="h-32 bg-muted rounded"></div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !property) {
    return (
      <div className="min-h-screen bg-background p-4 md:p-8">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex items-center space-x-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Retour
              </Button>
            </Link>
          </div>
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <h3 className="text-lg font-semibold text-foreground mb-2">Bien introuvable</h3>
              <p className="text-muted-foreground mb-4">{error || "Ce bien n'existe pas ou a été supprimé."}</p>
              <Link href="/">
                <Button className="bg-blue-600 hover:bg-blue-700">Retour à la liste</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center space-x-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Retour
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground">{property.title}</h1>
              <p className="text-muted-foreground flex items-center mt-1">
                <MapPin className="w-4 h-4 mr-1" />
                {property.localisation}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Link href={`/properties/${property.id}/edit`}>
              <Button
                variant="outline"
                size="sm"
                className="border-blue-600 text-blue-600 hover:bg-blue-50 bg-transparent"
              >
                <Edit className="w-4 h-4 mr-2" />
                Modifier
              </Button>
            </Link>
            <Button variant="destructive" size="sm" onClick={handleDelete}>
              <Trash2 className="w-4 h-4 mr-2" />
              Supprimer
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Images Gallery */}
            <Card>
              <CardContent className="p-0">
                {property.images && property.images.length > 0 ? (
                  <div className="relative">
                    <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                      <img
                        src={getImageUrl(property.images[currentImageIndex]) || "/placeholder.svg"}
                        alt={`${property.title} - Image ${currentImageIndex + 1}`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.src = "/placeholder.svg?height=600&width=800"
                        }}
                      />
                    </div>

                    {/* Navigation buttons */}
                    {property.images.length > 1 && (
                      <>
                        <Button
                          variant="outline"
                          size="icon"
                          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white"
                          onClick={prevImage}
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="icon"
                          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white"
                          onClick={nextImage}
                        >
                          <ChevronRight className="w-4 h-4" />
                        </Button>

                        {/* Image counter */}
                        <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                          {currentImageIndex + 1} / {property.images.length}
                        </div>
                      </>
                    )}

                    {/* Thumbnails */}
                    {property.images.length > 1 && (
                      <div className="flex gap-2 p-4 overflow-x-auto">
                        {property.images.map((image, index) => (
                          <button
                            key={index}
                            onClick={() => setCurrentImageIndex(index)}
                            className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                              index === currentImageIndex
                                ? "border-blue-600 scale-105"
                                : "border-transparent opacity-60 hover:opacity-100"
                            }`}
                          >
                            <img
                              src={getImageUrl(image, "/placeholder.svg?height=80&width=80") || "/placeholder.svg"}
                              alt={`Thumbnail ${index + 1}`}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.currentTarget.src = "/placeholder.svg?height=80&width=80"
                              }}
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                    <Home className="w-16 h-16 text-muted-foreground" />
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle>Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground whitespace-pre-wrap leading-relaxed">{property.description}</p>
              </CardContent>
            </Card>

            {/* Équipements */}
            {property.equipement && property.equipement.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Équipements</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {property.equipement.map((equipment, index) => (
                      <Badge key={index} variant="secondary" className="text-sm">
                        {equipment}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Prix et infos principales */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl md:text-3xl font-bold text-blue-600">
                  {formatPrice(property.price)}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Type</span>
                  <Badge className="bg-blue-600">{property.type}</Badge>
                </div>

                <Separator />

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground flex items-center">
                      <Home className="w-4 h-4 mr-2" />
                      Surface
                    </span>
                    <span className="font-medium">{property.surface} m²</span>
                  </div>

                  {property.type !== "Terrain" && (
                    <>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground flex items-center">
                          <Bed className="w-4 h-4 mr-2" />
                          Chambres
                        </span>
                        <span className="font-medium">{property.chambres}</span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground flex items-center">
                          <Bath className="w-4 h-4 mr-2" />
                          Salles de bain
                        </span>
                        <span className="font-medium">{property.salle_de_bain}</span>
                      </div>
                    </>
                  )}
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Statut</span>
                  <Badge variant={property.status === "en cours" ? "default" : "secondary"}>{property.status}</Badge>
                </div>

                <Button className="w-full bg-blue-600 hover:bg-blue-700 mt-4">Contacter le propriétaire</Button>
              </CardContent>
            </Card>

            {/* Informations complémentaires */}
            <Card>
              <CardHeader>
                <CardTitle>Informations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <span className="text-sm text-muted-foreground">Adresse complète</span>
                  <p className="font-medium">{property.adresse_complet}</p>
                </div>

                <div className="flex items-center text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4 mr-2" />
                  Créé le {formatDate(property.created_at)}
                </div>

                {property.owner && (
                  <>
                    <Separator />
                    <div>
                      <span className="text-sm text-muted-foreground">Propriétaire</span>
                      <p className="font-medium">{property.owner.name}</p>
                      <p className="text-sm text-muted-foreground">{property.owner.agence}</p>
                      <p className="text-sm text-muted-foreground">{property.owner.contact}</p>
                    </div>
                  </>
                )}
              </CardContent>
            </Card> 
          </div>
        </div>
      </div>
    </div>
  )
}
