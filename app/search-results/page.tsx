"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Home, Bed, Bath, ArrowLeft, Square } from "lucide-react"
import { apiClient, type PropertyOut } from "@/lib/api"
import Link from "next/link"

// Fonction pour construire l'URL complète de l'image
const getImageUrl = (imagePath: string): string => {
  if (!imagePath) return "/placeholder.svg"
  
  // Extraire le nom du fichier du chemin (ex: "uploads/images\\filename.png" -> "filename.png")
  const fileName = imagePath.split(/[/\\]/).pop()
  if (!fileName) return "/placeholder.svg"
  
  // Construire l'URL complète vers le serveur backend
  const baseUrl = "http://localhost:8000"
  return `${baseUrl}/uploads/images/${fileName}`
}

export default function SearchResultsPage() {
  const searchParams = useSearchParams()
  const [properties, setProperties] = useState<PropertyOut[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [sortBy, setSortBy] = useState("recent")

  const tab = searchParams.get("tab") || "ACHETER"
  const departement = searchParams.get("departement") || ""
  const rechercher = searchParams.get("rechercher") || ""
  const budgetMin = searchParams.get("budgetMin") || ""
  const budgetMax = searchParams.get("budgetMax") || ""

  useEffect(() => {
    const performSearch = async () => {
      setIsLoading(true)
      setError(null)

      try {
        const allProperties = await apiClient.getAllProperties()
        let filtered = allProperties

        // Filtrer par département/localisation
        if (departement) {
          filtered = filtered.filter(
            (p) =>
              p.localisation.toLowerCase().includes(departement.toLowerCase()) ||
              p.adresse_complet.toLowerCase().includes(departement.toLowerCase()),
          )
        }

        // Filtrer par type de bien
        if (rechercher) {
          filtered = filtered.filter((p) => p.type.toLowerCase() === rechercher.toLowerCase())
        }

        // Filtrer par budget minimum
        if (budgetMin) {
          filtered = filtered.filter((p) => p.price >= Number.parseInt(budgetMin))
        }

        // Filtrer par budget maximum
        if (budgetMax) {
          filtered = filtered.filter((p) => p.price <= Number.parseInt(budgetMax))
        }

        // Trier les résultats
        switch (sortBy) {
          case "price-asc":
            filtered.sort((a, b) => a.price - b.price)
            break
          case "price-desc":
            filtered.sort((a, b) => b.price - a.price)
            break
          case "surface-desc":
            filtered.sort((a, b) => b.surface - a.surface)
            break
          default:
            // Garder l'ordre original (plus récent)
            break
        }

        setProperties(filtered)
      } catch (error) {
        console.error("[SearchResults] Erreur:", error)
        setError("Erreur lors de la recherche des propriétés. Veuillez réessayer.")
      } finally {
        setIsLoading(false)
      }
    }

    performSearch()
  }, [departement, rechercher, budgetMin, budgetMax, sortBy])

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "XOF",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
            <span className="ml-3 text-lg">Recherche en cours...</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-6">
          <Link href="/">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour à l'accueil
            </Button>
          </Link>

          <div className="bg-white p-4 rounded-lg shadow-sm">
            <h1 className="text-2xl font-bold mb-2">Résultats de recherche</h1>
            <div className="flex flex-wrap gap-2 text-sm text-gray-600">
              <Badge variant="outline">{tab}</Badge>
              {departement && <Badge variant="outline">Localisation: {departement}</Badge>}
              {rechercher && <Badge variant="outline">Type: {rechercher}</Badge>}
              {budgetMin && (
                <Badge variant="outline">Budget min: {Number.parseInt(budgetMin).toLocaleString()} FCFA</Badge>
              )}
              {budgetMax && (
                <Badge variant="outline">Budget max: {Number.parseInt(budgetMax).toLocaleString()} FCFA</Badge>
              )}
            </div>
          </div>
        </div>

        {error ? (
          <Card className="border-red-200 bg-red-50">
            <CardContent className="p-6 text-center">
              <p className="text-red-600">{error}</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm">
              <h2 className="text-xl font-semibold">
                {properties.length} bien{properties.length !== 1 ? "s" : ""} trouvé{properties.length !== 1 ? "s" : ""}
              </h2>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Trier par" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recent">Plus récent</SelectItem>
                  <SelectItem value="price-asc">Prix croissant</SelectItem>
                  <SelectItem value="price-desc">Prix décroissant</SelectItem>
                  <SelectItem value="surface-desc">Surface décroissante</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {properties.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Home className="w-16 h-16 text-gray-400 mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Aucun bien trouvé</h3>
                  <p className="text-gray-600 text-center">
                    Essayez de modifier vos critères de recherche pour voir plus de résultats.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {properties.map((property) => {
                  const imageUrl = property.images && property.images.length > 0 
                    ? getImageUrl(property.images[0]) 
                    : "/placeholder.svg"

                  return (
                    <Card key={property.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="aspect-video bg-gray-200 relative">
                        {property.images && property.images.length > 0 ? (
                          <img
                            src={imageUrl}
                            alt={property.title}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              console.error("[SearchResults] Erreur de chargement:", imageUrl)
                              e.currentTarget.onerror = null
                              e.currentTarget.src = "/placeholder.svg"
                            }}
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Home className="w-12 h-12 text-gray-400" />
                          </div>
                        )}
                        <Badge className="absolute top-2 left-2 bg-blue-600 text-white">{property.type}</Badge>
                        <Badge 
                          className="absolute top-2 right-2"
                          variant={property.status === "en cours" ? "default" : "secondary"}
                        >
                          {property.status}
                        </Badge>
                      </div>

                      <CardContent className="p-4">
                        <div className="space-y-2">
                          <h3 className="font-semibold text-gray-900 line-clamp-1">{property.title}</h3>
                          <p className="text-sm text-gray-600 flex items-center">
                            <MapPin className="w-4 h-4 mr-1" />
                            {property.localisation}
                          </p>

                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span className="flex items-center">
                              <Square className="w-4 h-4 mr-1" />
                              {property.surface}m²
                            </span>
                            <span className="flex items-center">
                              <Bed className="w-4 h-4 mr-1" />
                              {property.chambres}
                            </span>
                            <span className="flex items-center">
                              <Bath className="w-4 h-4 mr-1" />
                              {property.salle_de_bain}
                            </span>
                          </div>

                          <div className="flex items-center justify-between pt-2">
                            <span className="text-lg font-bold text-blue-600">{formatPrice(property.price)}</span>
                          </div>

                          <div className="pt-3">
                            <Button asChild className="w-full">
                              <Link href={`/properties/${property.id}`}>Voir les détails</Link>
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}