"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Search } from "lucide-react"
import { useRouter } from "next/navigation"

export function PropertySearch() {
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

  const [filters, setFilters] = useState({
    localisation: "all",
    type: "all",
    priceMax: "",
    surfaceMin: "",
  })

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (filters.localisation !== "all") {
      const locationLabel = locations.find((l) => l.value === filters.localisation)?.label || ""
      params.append("localisation", locationLabel)
    }
    if (filters.type !== "all") {
      const typeLabel = propertyTypes.find((t) => t.value === filters.type)?.label || ""
      params.append("type", typeLabel)
    }
    if (filters.priceMax) {
      params.append("priceMax", filters.priceMax)
    }
    if (filters.surfaceMin) {
      params.append("surfaceMin", filters.surfaceMin)
    }
    router.push(`/recherche?${params.toString()}`)
  }

  const handleClear = () => {
    setFilters({
      localisation: "all",
      type: "all",
      priceMax: "",
      surfaceMin: "",
    })
  }

  return (
    <div className="container mx-auto px-2 sm:px-4">
      <Card className="bg-white shadow-lg rounded-xl border-0">
        <CardContent className="p-3 sm:p-4">
          {/* Desktop: Une seule ligne avec tous les champs */}
          <div className="hidden lg:flex items-center gap-2">
            <Select
              value={filters.localisation}
              onValueChange={(value) => setFilters({ ...filters, localisation: value })}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Localisation" />
              </SelectTrigger>
              <SelectContent>
                {locations.map((loc) => (
                  <SelectItem key={loc.value} value={loc.value}>
                    {loc.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={filters.type}
              onValueChange={(value) => setFilters({ ...filters, type: value })}
            >
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                {propertyTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="relative flex-1">
              <Input
                placeholder="Budget maximum"
                type="number"
                className="w-full"
                value={filters.priceMax}
                onChange={(e) => setFilters({ ...filters, priceMax: e.target.value })}
              />
            </div>

            <div className="relative flex-1">
              <Input
                placeholder="Surface minimum"
                type="number"
                className="w-full"
                value={filters.surfaceMin}
                onChange={(e) => setFilters({ ...filters, surfaceMin: e.target.value })}
              />
            </div>

            <Button
              onClick={handleSearch}
              className="bg-blue-600 hover:bg-blue-700 px-6"
              aria-label="Rechercher des propriétés"
            >
              <Search className="w-4 h-4 mr-2" />
              Rechercher
            </Button>

            <Button
              variant="outline"
              onClick={handleClear}
              className="px-4 bg-transparent"
              aria-label="Effacer les filtres"
            >
              Effacer
            </Button>
          </div>

          {/* Tablette: Deux lignes compactes */}
          <div className="hidden md:flex lg:hidden flex-col gap-2">
            <div className="flex items-center gap-2">
              <Select
                value={filters.localisation}
                onValueChange={(value) => setFilters({ ...filters, localisation: value })}
              >
                <SelectTrigger className="flex-1">
                  <SelectValue placeholder="Localisation" />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((loc) => (
                    <SelectItem key={loc.value} value={loc.value}>
                      {loc.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={filters.type}
                onValueChange={(value) => setFilters({ ...filters, type: value })}
              >
                <SelectTrigger className="flex-1">
                  <SelectValue placeholder="Type" />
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

            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Input
                  placeholder="Budget maximum"
                  type="number"
                  className="w-full"
                  value={filters.priceMax}
                  onChange={(e) => setFilters({ ...filters, priceMax: e.target.value })}
                />
              </div>

              <div className="relative flex-1">
                <Input
                  placeholder="Surface minimum"
                  type="number"
                  className="w-full"
                  value={filters.surfaceMin}
                  onChange={(e) => setFilters({ ...filters, surfaceMin: e.target.value })}
                />
              </div>

              <Button
                onClick={handleSearch}
                className="bg-blue-600 hover:bg-blue-700"
                aria-label="Rechercher"
              >
                <Search className="w-4 h-4" />
              </Button>

              <Button
                variant="outline"
                onClick={handleClear}
                className="px-4 bg-transparent"
                aria-label="Effacer"
              >
                Effacer
              </Button>
            </div>
          </div>

          {/* Mobile: Layout vertical optimisé */}
          <div className="flex md:hidden flex-col gap-3">
            <Select
              value={filters.localisation}
              onValueChange={(value) => setFilters({ ...filters, localisation: value })}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Localisation" />
              </SelectTrigger>
              <SelectContent>
                {locations.map((loc) => (
                  <SelectItem key={loc.value} value={loc.value}>
                    {loc.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={filters.type}
              onValueChange={(value) => setFilters({ ...filters, type: value })}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Type de bien" />
              </SelectTrigger>
              <SelectContent>
                {propertyTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="relative w-full">
              <Input
                placeholder="Budget maximum"
                type="number"
                className="w-full"
                value={filters.priceMax}
                onChange={(e) => setFilters({ ...filters, priceMax: e.target.value })}
              />
            </div>

            <div className="relative w-full">
              <Input
                placeholder="Surface minimum"
                type="number"
                className="w-full"
                value={filters.surfaceMin}
                onChange={(e) => setFilters({ ...filters, surfaceMin: e.target.value })}
              />
            </div>

            <div className="flex gap-2">
              <Button
                onClick={handleSearch}
                className="bg-blue-600 hover:bg-blue-700 flex-1"
                aria-label="Rechercher des propriétés"
              >
                <Search className="w-4 h-4 mr-2" />
                Rechercher
              </Button>

              <Button
                variant="outline"
                onClick={handleClear}
                className="px-6 bg-transparent"
                aria-label="Effacer les filtres"
              >
                Effacer
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
