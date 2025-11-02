"use client"
import { useState, useEffect } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Home, Bed, Bath, Search, ArrowLeft } from "lucide-react"
import { apiClient, type PropertyOut } from "@/lib/api"

export function SearchResults() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const locations = [
    { value: "all", label: "Toutes localisations" },
    { value: "dakar", label: "Dakar" },
    { value: "thies", label: "Thiès" },
    { value: "saint-louis", label: "Saint-Louis" },
    { value: "mbour", label: "Mbour" },
    { value: "ziguinchor", label: "Ziguinchor" },
    { value: "kaolack", label: "Kaolack" },
    { value: "touba", label: "Touba" },
    { value: "diourbel", label: "Diourbel" },
    { value: "louga", label: "Louga" },
    { value: "kolda", label: "Kolda" },
  ]

  const propertyTypes = [
    { value: "all", label: "Tous types" },
    { value: "appartement", label: "Appartement" },
    { value: "maison", label: "Maison" },
    { value: "villa", label: "Villa" },
    { value: "terrain", label: "Terrain" },
  ]

  // Récupérer les paramètres de recherche depuis l'URL
  const [filters, setFilters] = useState({
    localisation: searchParams.get("localisation") || "all",
    type: searchParams.get("type") || "all",
    priceMax: searchParams.get("priceMax") || "",
    surfaceMin: searchParams.get("surfaceMin") || "",
  })

  const [properties, setProperties] = useState<PropertyOut[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    handleSearch()
  }, [])

  const handleSearch = async () => {
    setIsLoading(true)
    setError(null)
    try {
      const allProperties = await apiClient.getAllProperties()
      let filtered = allProperties

      // Filtre par localisation
      if (filters.localisation !== "all") {
        const locationLabel = locations.find((l) => l.value === filters.localisation)?.label || ""
        filtered = filtered.filter(
          (p) =>
            p.localisation.toLowerCase().includes(locationLabel.toLowerCase()) ||
            p.adresse_complet.toLowerCase().includes(locationLabel.toLowerCase()),
        )
      }

      // Filtre par type
      if (filters.type !== "all") {
        const typeLabel = propertyTypes.find((t) => t.value === filters.type)?.label || ""
        filtered = filtered.filter((p) => p.type.toLowerCase() === typeLabel.toLowerCase())
      }

      // Filtre par budget max
      if (filters.priceMax) {
        filtered = filtered.filter((p) => p.price <= Number(filters.priceMax))
      }

      // Filtre par surface min
      if (filters.surfaceMin) {
        filtered = filtered.filter((p) => p.surface >= Number(filters.surfaceMin))
      }

      setProperties(filtered)
    } catch (e) {
      console.error(e)
      setError("Erreur lors de la recherche. Veuillez réessayer.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleUpdateSearch = () => {
    // Mettre à jour l'URL avec les nouveaux paramètres
    const params = new URLSearchParams()

    if (filters.localisation !== "all") {
      params.append("localisation", filters.localisation)
    }
    if (filters.type !== "all") {
      params.append("type", filters.type)
    }
    if (filters.priceMax) {
      params.append("priceMax", filters.priceMax)
    }
    if (filters.surfaceMin) {
      params.append("surfaceMin", filters.surfaceMin)
    }

    router.push(`/recherche?${params.toString()}`)
    handleSearch()
  }

  const handleClear = () => {
    setFilters({
      localisation: "all",
      type: "all",
      priceMax: "",
      surfaceMin: "",
    })
    router.push("/recherche")
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "XOF",
      minimumFractionDigits: 0,
    }).format(price)
  }

  return (
    <div className="space-y-6">
      {/* Bouton retour */}
      <Button variant="ghost" asChild className="mb-4">
        <Link href="/">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Retour à l'accueil
        </Link>
      </Button>

      {/* Formulaire de recherche */}
      <Card className="bg-white shadow-sm">
        <CardContent className="p-4">
          <div className="grid grid-cols-1 gap-3">
            {/* Première ligne - Localisation et Type */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Select
                value={filters.localisation}
                onValueChange={(value) => setFilters({ ...filters, localisation: value })}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Sélectionnez une localisation" />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((loc) => (
                    <SelectItem key={loc.value} value={loc.value}>
                      {loc.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={filters.type} onValueChange={(value) => setFilters({ ...filters, type: value })}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Sélectionnez un type" />
                </SelectTrigger>
                <SelectContent>
                  {propertyTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Deuxième ligne - Budget et Surface */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="relative">
                <Input
                  placeholder="Budget max (FCFA)"
                  type="number"
                  className="pl-12 w-full"
                  value={filters.priceMax}
                  onChange={(e) => setFilters({ ...filters, priceMax: e.target.value })}
                />
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-xs text-gray-400">FCFA</span>
              </div>

              <div className="relative">
                <Input
                  placeholder="Surface min (m²)"
                  type="number"
                  className="pl-12 w-full"
                  value={filters.surfaceMin}
                  onChange={(e) => setFilters({ ...filters, surfaceMin: e.target.value })}
                />
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-xs text-gray-400">m²</span>
              </div>
            </div>

            {/* Boutons */}
            <div className="flex flex-col sm:flex-row gap-2">
              <Button
                onClick={handleUpdateSearch}
                disabled={isLoading}
                className="bg-blue-600 hover:bg-blue-700 flex-1"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto" />
                ) : (
                  <>
                    <Search className="w-4 h-4 mr-2" />
                    Rechercher
                  </>
                )}
              </Button>
              <Button variant="outline" onClick={handleClear} className="flex-1 bg-transparent">
                Effacer
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Résultats */}
      {error && (
        <div className="text-center p-4 bg-red-50 rounded-lg">
          <p className="text-red-600">{error}</p>
        </div>
      )}

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card key={i} className="animate-pulse">
              <div className="aspect-video bg-gray-200" />
              <CardContent className="p-4">
                <div className="h-4 bg-gray-200 rounded mb-2" />
                <div className="h-3 bg-gray-200 rounded w-2/3" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : properties.length === 0 ? (
        <div className="text-center p-12 bg-gray-50 rounded-lg">
          <Home className="mx-auto w-16 h-16 text-gray-300 mb-4" />
          <h3 className="text-xl font-semibold mb-2">Aucun bien trouvé</h3>
          <p className="text-gray-600 mb-4">Aucune propriété ne correspond à vos critères de recherche.</p>
          <Button variant="outline" onClick={handleClear} className="text-blue-600 bg-transparent">
            Réinitialiser les filtres
          </Button>
        </div>
      ) : (
        <>
          <div className="flex justify-between items-center">
            <p className="text-gray-600">
              <span className="font-semibold">{properties.length}</span>{" "}
              {properties.length > 1 ? "biens trouvés" : "bien trouvé"}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {properties.map((property) => (
              <Card key={property.id} className="hover:shadow-lg transition-shadow">
                <div className="relative aspect-video bg-gray-100">
                  {property.images?.[0] ? (
                    <img
                      src={property.images[0] || "/placeholder.svg"}
                      alt={property.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <Home className="mx-auto w-12 h-12 text-gray-300 mt-16" />
                  )}
                  <Badge className="absolute top-2 left-2 bg-blue-600 text-white">{property.type}</Badge>
                  <Badge
                    className="absolute top-2 right-2"
                    variant={property.status === "disponible" ? "default" : "secondary"}
                  >
                    {property.status}
                  </Badge>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-lg mb-2 line-clamp-1">{property.title}</h3>
                  <p className="text-sm text-gray-500 flex items-center mb-3">
                    <MapPin className="w-4 h-4 mr-1" />
                    {property.localisation}
                  </p>
                  <div className="flex justify-between mb-3 text-sm">
                    <span className="flex items-center text-gray-500">
                      <Home className="w-4 h-4 mr-1" />
                      {property.surface}m²
                    </span>
                    <span className="flex items-center text-gray-500">
                      <Bed className="w-4 h-4 mr-1" />
                      {property.chambres}
                    </span>
                    <span className="flex items-center text-gray-500">
                      <Bath className="w-4 h-4 mr-1" />
                      {property.salle_de_bain}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-blue-600">{formatPrice(property.price)}</span>
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/propriete/${property.id}`}>Voir détails</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

