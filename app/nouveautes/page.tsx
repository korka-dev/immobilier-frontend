"use client"
import { useEffect, useState, useMemo } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MapPin, Bed, Bath, Square, Search } from "lucide-react"
import { apiClient, type PropertyOut } from "@/lib/api"
import Link from "next/link"

export default function NouveautesPage() {
  const [properties, setProperties] = useState<PropertyOut[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        setLoading(true)
        const data = await apiClient.getAllProperties()
        setProperties(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erreur lors du chargement des propriétés")
      } finally {
        setLoading(false)
      }
    }
    fetchProperties()
  }, [])

  // Filtrage en temps réel des propriétés
  const filteredProperties = useMemo(() => {
    if (!searchQuery.trim()) return properties

    const query = searchQuery.toLowerCase()
    return properties.filter((property) => {
      return (
        property.title?.toLowerCase().includes(query) ||
        property.adresse_complet?.toLowerCase().includes(query) ||
        property.type?.toLowerCase().includes(query) ||
        property.status?.toLowerCase().includes(query) ||
        property.description?.toLowerCase().includes(query)
      )
    })
  }, [properties, searchQuery])

  return (
    <main className="min-h-screen">
      <Header />
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">Toutes les Nouveautés</h1>
          <p className="text-lg text-muted-foreground">Découvrez tous nos biens immobiliers disponibles</p>
        </div>

        {/* Barre de recherche */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Rechercher par titre, adresse, type, statut..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-6 text-base"
            />
          </div>
          {searchQuery && (
            <p className="text-sm text-muted-foreground mt-2 text-center">
              {filteredProperties.length} résultat{filteredProperties.length !== 1 ? "s" : ""} trouvé{filteredProperties.length !== 1 ? "s" : ""}
            </p>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(9)].map((_, i) => (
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
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-destructive text-lg">Erreur: {error}</p>
          </div>
        ) : filteredProperties.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              {searchQuery 
                ? `Aucune propriété ne correspond à "${searchQuery}"`
                : "Aucune propriété disponible pour le moment."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProperties.map((property) => (
              <Card key={property.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48 bg-muted">
                  {property.images && property.images.length > 0 ? (
                    <>
                      <img
                        src={property.images[0]}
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
        )}
      </div>
      <Footer />
    </main>
  )
}