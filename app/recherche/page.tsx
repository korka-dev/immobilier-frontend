"use client"

import { Suspense, useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Bed, Bath, Square, Euro, Home } from "lucide-react"
import { apiClient, type PropertyOut } from "@/lib/api"
import Link from "next/link"

const getImageUrl = (imagePath: string): string => {
  if (!imagePath) return "/placeholder.svg"

  const fileName = imagePath.split(/[/\\]/).pop()
  if (!fileName) return "/placeholder.svg"

  const baseUrl ="https://immobilier-api-u1by.onrender.com"
  return `${baseUrl}/uploads/images/${fileName}`
}

function SearchResults() {
  const searchParams = useSearchParams()
  type PropertyWithImageUrls = PropertyOut & { imageUrls: string[] }
  const [properties, setProperties] = useState<PropertyWithImageUrls[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const localisation = searchParams.get("localisation") || "all"
  const type = searchParams.get("type") || "all"
  const priceMax = searchParams.get("priceMax") || ""
  const surfaceMin = searchParams.get("surfaceMin") || ""

  useEffect(() => {
    const fetchAndFilterProperties = async () => {
      try {
        setLoading(true)
        const allProperties = await apiClient.getAllProperties()
        let filtered = allProperties

        if (localisation !== "all") {
          filtered = filtered.filter(
            (p) =>
              p.localisation.toLowerCase().includes(localisation.toLowerCase()) ||
              p.adresse_complet.toLowerCase().includes(localisation.toLowerCase()),
          )
        }

        if (type !== "all") {
          filtered = filtered.filter((p) => p.type.toLowerCase() === type.toLowerCase())
        }

        if (priceMax) {
          filtered = filtered.filter((p) => p.price <= Number(priceMax))
        }

        if (surfaceMin) {
          filtered = filtered.filter((p) => p.surface >= Number(surfaceMin))
        }

        const propertiesWithImageUrls = filtered.map((property) => ({
          ...property,
          imageUrls: property.images?.map((img) => getImageUrl(img)) || [],
        }))

        setProperties(propertiesWithImageUrls)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erreur lors du chargement des propriétés")
      } finally {
        setLoading(false)
      }
    }
    fetchAndFilterProperties()
  }, [localisation, type, priceMax, surfaceMin])

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <div className="h-48 bg-muted rounded-t-lg"></div>
            <CardContent className="p-4">
              <div className="h-4 bg-muted rounded mb-2"></div>
              <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-muted rounded w-1/2"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12 bg-red-50 rounded-lg">
        <p className="text-red-600 text-lg">Erreur: {error}</p>
      </div>
    )
  }

  if (properties.length === 0) {
    return (
      <div className="text-center py-12 bg-gray-50 rounded-lg">
        <Home className="mx-auto w-16 h-16 text-gray-300 mb-4" />
        <p className="text-gray-600 text-lg mb-4">Aucun bien trouvé avec ces critères</p>
        <Button asChild variant="outline">
          <Link href="/">Retour à l'accueil</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {properties.map((property) => (
        <Card key={property.id} className="overflow-hidden hover:shadow-lg transition-shadow">
          <div className="relative h-48 bg-muted">
            {property.imageUrls && property.imageUrls.length > 0 ? (
              <>
                <img
                  src={property.imageUrls[0] || "/placeholder.svg"}
                  alt={property.title || "Image de la propriété"}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.onerror = null
                    e.currentTarget.src = "/placeholder.svg"
                  }}
                  loading="lazy"
                />
                <Badge className="absolute top-2 right-2 bg-primary text-xs">{property.status}</Badge>
              </>
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-muted">
                <Square className="h-12 w-12 text-muted-foreground" />
              </div>
            )}
          </div>

          <CardContent className="p-4">
            <h3 className="font-semibold text-lg mb-2 line-clamp-1">{property.title}</h3>
            <div className="flex items-center text-muted-foreground mb-2">
              <MapPin className="h-4 w-4 mr-1" />
              <span className="text-sm line-clamp-1">{property.adresse_complet}</span>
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
            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
              <div className="flex items-center">
                <Square className="h-4 w-4 mr-1" />
                {property.surface}m²
              </div>
              <div className="flex items-center">
                <Bed className="h-4 w-4 mr-1" />
                {property.chambres}
              </div>
              <div className="flex items-center">
                <Bath className="h-4 w-4 mr-1" />
                {property.salle_de_bain}
              </div>
            </div>
          </CardContent>

          <CardFooter className="p-4 pt-0">
            <Button asChild className="w-full">
              <Link href={`/properties/${property.id}`}>Voir les détails</Link>
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}

export default function RecherchePage() {
  return (
    <main className="min-h-screen">
      <Header />

      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Résultats de recherche</h1>
          <p className="text-lg text-muted-foreground">Biens correspondant à vos critères</p>
        </div>

        <Suspense fallback={<div className="text-center">Chargement...</div>}>
          <SearchResults />
        </Suspense>
      </div>

      <Footer />
    </main>
  )
}
