"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Bed, Bath, Square, ChevronLeft, ChevronRight } from "lucide-react"
import { apiClient, type PropertyOut } from "@/lib/api"
import Link from "next/link"

export function PropertiesShowcase() {
  const [properties, setProperties] = useState<PropertyOut[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState<Record<number, number>>({})

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        setLoading(true)
        const data = await apiClient.getAllProperties()

        setProperties(data.slice(0, 6))
        const initialIndexes: Record<number, number> = {}
        data.slice(0, 6).forEach((property) => {
          initialIndexes[property.id] = 0
        })
        setCurrentImageIndex(initialIndexes)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erreur lors du chargement des propriétés")
      } finally {
        setLoading(false)
      }
    }
    fetchProperties()
  }, [])

  const nextImage = (propertyId: number, totalImages: number, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setCurrentImageIndex((prev) => ({
      ...prev,
      [propertyId]: (prev[propertyId] + 1) % totalImages,
    }))
  }

  const prevImage = (propertyId: number, totalImages: number, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setCurrentImageIndex((prev) => ({
      ...prev,
      [propertyId]: (prev[propertyId] - 1 + totalImages) % totalImages,
    }))
  }

  const goToImage = (propertyId: number, index: number, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setCurrentImageIndex((prev) => ({
      ...prev,
      [propertyId]: index,
    }))
  }

  if (loading) {
    return (
      <section className="py-12 md:py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              <span className="hidden sm:inline">Propriétés Disponibles</span>
              <span className="sm:hidden">Nos Biens</span>
            </h2>
            <p className="text-sm md:text-base text-muted-foreground">
              <span className="hidden sm:inline">Découvrez notre sélection de biens immobiliers</span>
              <span className="sm:hidden">Sélection de biens</span>
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <div className="h-40 md:h-48 bg-muted rounded-t-lg"></div>
                <CardContent className="p-3 md:p-4">
                  <div className="h-4 bg-muted rounded mb-2"></div>
                  <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-muted rounded w-1/2"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="py-12 md:py-16 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            <span className="hidden sm:inline">Propriétés Disponibles</span>
            <span className="sm:hidden">Nos Biens</span>
          </h2>
          <p className="text-destructive text-sm md:text-base">Erreur: {error}</p>
        </div>
      </section>
    )
  }

  return (
    <section className="py-12 md:py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            <span className="hidden sm:inline">Nouveautés</span>
            <span className="sm:hidden">Nos Biens</span>
          </h2>
          <p className="text-sm md:text-base text-muted-foreground">
            <span className="hidden sm:inline">Découvrez notre sélection de biens immobiliers</span>
            <span className="sm:hidden">Sélection de biens</span>
          </p>
        </div>

        {properties.length === 0 ? (
          <div className="text-center py-8 md:py-12">
            <p className="text-muted-foreground text-sm md:text-base">Aucune propriété disponible pour le moment.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12">
              {properties.map((property) => {
                const currentIndex = currentImageIndex[property.id] || 0
                const hasMultipleImages = property.images && property.images.length > 1

                return (
                  <Card key={property.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative h-40 md:h-48 bg-muted group">
                      {property.images && property.images.length > 0 ? (
                        <>
                          <img
                            src={property.images[currentIndex] || "/placeholder.svg"}
                            alt={`${property.title || "Image de la propriété"} - Image ${currentIndex + 1}`}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              console.error("[PropertiesShowcase] Erreur de chargement:", property.images[currentIndex])
                              e.currentTarget.onerror = null
                              e.currentTarget.src = "/placeholder.svg"
                            }}
                            loading="lazy"
                          />
                          <Badge className="absolute top-2 right-2 bg-primary text-xs">{property.status}</Badge>

                          {hasMultipleImages && (
                            <>
                              <button
                                onClick={(e) => prevImage(property.id, property.images.length, e)}
                                className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                                aria-label="Image précédente"
                              >
                                <ChevronLeft className="h-4 w-4" />
                              </button>
                              <button
                                onClick={(e) => nextImage(property.id, property.images.length, e)}
                                className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                                aria-label="Image suivante"
                              >
                                <ChevronRight className="h-4 w-4" />
                              </button>

                              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
                                {property.images.map((_, index) => (
                                  <button
                                    key={index}
                                    onClick={(e) => goToImage(property.id, index, e)}
                                    className={`w-2 h-2 rounded-full transition-all ${
                                      index === currentIndex ? "bg-white w-4" : "bg-white/50 hover:bg-white/75"
                                    }`}
                                    aria-label={`Aller à l'image ${index + 1}`}
                                  />
                                ))}
                              </div>
                            </>
                          )}
                        </>
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-muted">
                          <Square className="h-8 w-8 md:h-12 md:w-12 text-muted-foreground" />
                        </div>
                      )}
                    </div>

                    <CardContent className="p-3 md:p-4">
                      <h3 className="font-semibold text-base md:text-lg mb-2 line-clamp-1">{property.title}</h3>
                      <div className="flex items-center text-muted-foreground mb-2">
                        <MapPin className="h-3 w-3 md:h-4 md:w-4 mr-1" />
                        <span className="text-xs md:text-sm line-clamp-1">{property.adresse_complet}</span>
                      </div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center text-primary font-bold text-xl">
                          <span className="mr-1">CFA</span>
                          <span>{property.price.toLocaleString()}</span>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {property.type}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 md:gap-4 text-xs md:text-sm text-muted-foreground mb-3">
                        <div className="flex items-center">
                          <Square className="h-3 w-3 md:h-4 md:w-4 mr-1" />
                          {property.surface}m²
                        </div>
                        <div className="flex items-center">
                          <Bed className="h-3 w-3 md:h-4 md:w-4 mr-1" />
                          {property.chambres}
                        </div>
                        <div className="flex items-center">
                          <Bath className="h-3 w-3 md:h-4 md:w-4 mr-1" />
                          {property.salle_de_bain}
                        </div>
                      </div>
                    </CardContent>

                    <CardFooter className="p-3 md:p-4 pt-0">
                      <Button asChild className="w-full text-sm">
                        <Link href={`/properties/${property.id}`}>
                          <span className="hidden sm:inline">Voir les détails</span>
                          <span className="sm:hidden">Détails</span>
                        </Link>
                      </Button>
                    </CardFooter>
                  </Card>
                )
              })}
            </div>

            <div className="text-center">
              <Button asChild variant="outline" size="lg" className="text-sm md:text-base bg-transparent">
                <Link href="/nouveautes">
                  <span className="hidden sm:inline">Voir toutes les propriétés</span>
                  <span className="sm:hidden">Toutes les propriétés</span>
                </Link>
              </Button>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
