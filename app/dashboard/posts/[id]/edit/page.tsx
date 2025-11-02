"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { PostForm } from "@/components/dashboard/post-form"
import { apiClient, type PropertyCreate, type PropertyOut, type PropertyUpdate } from "@/lib/api"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function EditPropertyPage() {
  const params = useParams()
  const router = useRouter()
  const [property, setProperty] = useState<PropertyOut | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingProperty, setIsLoadingProperty] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        if (!params.id) return
        const propertyData = await apiClient.getProperty(params.id as string)
        setProperty(propertyData)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erreur lors du chargement")
      } finally {
        setIsLoadingProperty(false)
      }
    }

    fetchProperty()
  }, [params.id])

  const handleSubmit = async (data: PropertyUpdate | PropertyCreate) => {
    if (!property) return

    setIsLoading(true)
    setError("")

    try {
      const updateData: PropertyUpdate = {}

      // Copy all fields except status
      if ("title" in data && data.title) updateData.title = data.title
      if ("price" in data && data.price !== undefined) updateData.price = data.price
      if ("type" in data && data.type) updateData.type = data.type
      if ("localisation" in data && data.localisation) updateData.localisation = data.localisation
      if ("adresse_complet" in data && data.adresse_complet) updateData.adresse_complet = data.adresse_complet
      if ("description" in data && data.description) updateData.description = data.description
      if ("surface" in data && data.surface !== undefined) updateData.surface = data.surface
      if ("chambres" in data && data.chambres !== undefined) updateData.chambres = data.chambres
      if ("salle_de_bain" in data && data.salle_de_bain !== undefined) updateData.salle_de_bain = data.salle_de_bain

      // Handle equipement - convert array to comma-separated string
      if ("equipement" in data && data.equipement) {
        if (Array.isArray(data.equipement)) {
          updateData.equipement = data.equipement.join(", ")
        } else {
          updateData.equipement = data.equipement
        }
      }

      // Handle images
      if ("images" in data && data.images) {
        updateData.images = data.images
      }

      // Update the property with all fields
      await apiClient.updateProperty(property.id, updateData)

      // If status was changed, update it separately
      if ("status" in data && data.status && data.status !== property.status) {
        await apiClient.updatePropertyStatus(property.id, data.status)
      }

      router.push("/dashboard/posts")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la modification")
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoadingProperty) {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" disabled>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour
          </Button>
        </div>
        <div className="animate-pulse">
          <div className="h-8 bg-muted rounded w-1/3 mb-4"></div>
          <div className="h-96 bg-muted rounded"></div>
        </div>
      </div>
    )
  }

  if (!property) {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <Link href="/dashboard/posts">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour
            </Button>
          </Link>
        </div>
        <div className="text-center py-12">
          <h3 className="text-lg font-semibold text-foreground mb-2">Bien introuvable</h3>
          <p className="text-muted-foreground mb-4">Ce bien n'existe pas ou a été supprimé.</p>
          <Link href="/dashboard/posts">
            <Button>Retour à la liste</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Link href="/dashboard/posts">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Modifier le bien</h1>
          <p className="text-muted-foreground">{property.title}</p>
        </div>
      </div>

      <PostForm post={property} onSubmit={handleSubmit} isLoading={isLoading} error={error} />
    </div>
  )
}
