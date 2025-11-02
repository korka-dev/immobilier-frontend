"use client"
import { useState, useMemo } from "react"
import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import {
  Edit,
  MapPin,
  Home,
  Bed,
  Bath,
  Maximize,
  Building,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Search,
  X,
  Trash2,
} from "lucide-react"
import type { PropertyOut } from "@/lib/api"
import Link from "next/link"

interface PostsTableProps {
  posts: PropertyOut[]
  onDelete: (id: string) => void
}

export function PostsTable({ posts, onDelete }: PostsTableProps) {
  const [selectedPost, setSelectedPost] = useState<PropertyOut | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [postToDelete, setPostToDelete] = useState<PropertyOut | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState("")
  const itemsPerPage = 6

  const sortedPosts = useMemo(() => {
    return [...posts].sort((a, b) => {
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    })
  }, [posts])

  const filteredPosts = useMemo(() => {
    if (!searchQuery.trim()) return sortedPosts

    const query = searchQuery.toLowerCase()

    return sortedPosts.filter((post) => {
      return (
        post.title.toLowerCase().includes(query) ||
        post.localisation.toLowerCase().includes(query) ||
        post.type.toLowerCase().includes(query) ||
        post.description?.toLowerCase().includes(query) ||
        post.adresse_complet?.toLowerCase().includes(query) ||
        post.equipement?.some((eq) => eq.toLowerCase().includes(query)) ||
        post.price.toString().includes(query)
      )
    })
  }, [sortedPosts, searchQuery])

  const formatPrice = (price: number) => {
    return (
      new Intl.NumberFormat("fr-FR", {
        style: "decimal",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(price) + " CFA"
    )
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const handleViewPost = (post: PropertyOut) => {
    setSelectedPost(post)
    setIsDialogOpen(true)
  }

  const getMainImage = (post: PropertyOut) => {
    if (post.images && post.images.length > 0) {
      return post.images[0]
    }
    return null
  }

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    setCurrentPage(1)
  }

  const clearSearch = () => {
    setSearchQuery("")
    setCurrentPage(1)
  }

  const totalPages = Math.ceil(filteredPosts.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentPosts = filteredPosts.slice(startIndex, endIndex)

  const goToPage = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      goToPage(currentPage - 1)
    }
  }

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      goToPage(currentPage + 1)
    }
  }

  const handleDeleteClick = (post: PropertyOut, e: React.MouseEvent) => {
    e.stopPropagation()
    setPostToDelete(post)
    setIsDeleteDialogOpen(true)
  }

  const handleConfirmDelete = async () => {
    if (postToDelete) {
      await onDelete(postToDelete.id)
      setIsDeleteDialogOpen(false)
      setPostToDelete(null)

      if (currentPosts.length === 1 && currentPage > 1) {
        setCurrentPage(currentPage - 1)
      }
    }
  }

  if (posts.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-8 sm:py-12">
          <div className="w-12 h-12 sm:w-16 sm:h-16 bg-muted rounded-full flex items-center justify-center mb-3 sm:mb-4">
            <Building className="w-6 h-6 sm:w-8 sm:h-8 text-muted-foreground" />
          </div>
          <h3 className="text-base sm:text-lg font-semibold text-foreground mb-1.5 sm:mb-2">Aucun bien immobilier</h3>
          <p className="text-xs sm:text-sm text-muted-foreground text-center px-4">
            Vous n'avez pas encore ajouté de bien immobilier.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <>
      <Card>
        <CardHeader className="space-y-3 sm:space-y-4">
          <div className="flex flex-col gap-3 sm:gap-4">
            <CardTitle className="text-lg sm:text-xl">Mes biens immobiliers</CardTitle>

            <div className="relative w-full">
              <Search className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Rechercher un bien..."
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="pl-8 sm:pl-10 pr-8 sm:pr-10 text-sm sm:text-base h-9 sm:h-10"
              />
              {searchQuery && (
                <button
                  onClick={clearSearch}
                  className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-3 sm:px-6">
          {filteredPosts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 sm:py-12">
              <Search className="w-10 h-10 sm:w-12 sm:h-12 text-muted-foreground mb-3 sm:mb-4" />
              <h3 className="text-base sm:text-lg font-semibold text-foreground mb-1.5 sm:mb-2">Aucun résultat</h3>
              <p className="text-xs sm:text-sm text-muted-foreground text-center mb-3 sm:mb-4 px-4">
                Aucun bien ne correspond à votre recherche "{searchQuery}"
              </p>
              <Button variant="outline" onClick={clearSearch} size="sm" className="text-xs sm:text-sm bg-transparent">
                Effacer la recherche
              </Button>
            </div>
          ) : (
            <>
              <div className="space-y-3 sm:space-y-4">
                {currentPosts.map((post) => (
                  <div
                    key={post.id}
                    className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 p-3 sm:p-4 border border-border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors"
                    onClick={() => handleViewPost(post)}
                  >
                    <div className="relative w-full sm:w-24 md:w-32 h-40 sm:h-24 md:h-32 flex-shrink-0 bg-muted rounded-lg overflow-hidden">
                      {getMainImage(post) ? (
                        <img
                          src={getMainImage(post)! || "/placeholder.svg"}
                          alt={post.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.onerror = null
                            e.currentTarget.src = "/placeholder.svg"
                          }}
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Building className="w-8 h-8 text-muted-foreground" />
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0 w-full">
                      <div className="flex flex-col gap-2 sm:gap-3">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-base sm:text-lg text-foreground line-clamp-1">
                            {post.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-muted-foreground line-clamp-1 flex items-center gap-1 mt-1">
                            <MapPin className="w-3 h-3 flex-shrink-0" />
                            {post.localisation}
                          </p>
                          <div className="flex items-center flex-wrap gap-1.5 sm:gap-2 mt-2">
                            <Badge variant="secondary" className="text-[10px] sm:text-xs">
                              {post.type}
                            </Badge>
                            <span className="text-[10px] sm:text-xs text-muted-foreground">
                              {post.surface && `${post.surface}m²`}
                              {post.chambres && ` • ${post.chambres} ch`}
                              {post.salle_de_bain && ` • ${post.salle_de_bain} SDB`}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between sm:justify-start sm:flex-col sm:items-start gap-2">
                          <div>
                            <p className="text-base sm:text-lg lg:text-xl font-semibold text-primary">
                              {formatPrice(post.price)}
                            </p>
                            <p className="text-[10px] sm:text-xs text-muted-foreground mt-0.5">
                              {formatDate(post.created_at)}
                            </p>
                          </div>
                          <Badge
                            variant={post.status === "en cours" ? "default" : "secondary"}
                            className="text-[10px] sm:text-xs"
                          >
                            {post.status}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {totalPages > 1 && (
                <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 border-t pt-3 sm:pt-4">
                  <div className="text-xs sm:text-sm text-muted-foreground">
                    Page {currentPage} sur {totalPages}
                  </div>

                  <div className="flex items-center gap-1.5 sm:gap-2 w-full sm:w-auto justify-center">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={goToPreviousPage}
                      disabled={currentPage === 1}
                      className="h-8 text-xs sm:text-sm flex-1 sm:flex-initial bg-transparent"
                    >
                      <ChevronLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4 sm:mr-1" />
                      <span className="hidden xs:inline">Préc.</span>
                    </Button>

                    <div className="hidden md:flex items-center gap-1">
                      {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                        let page: number
                        if (totalPages <= 5) {
                          page = i + 1
                        } else if (currentPage <= 3) {
                          page = i + 1
                        } else if (currentPage >= totalPages - 2) {
                          page = totalPages - 4 + i
                        } else {
                          page = currentPage - 2 + i
                        }

                        return (
                          <Button
                            key={page}
                            variant={currentPage === page ? "default" : "outline"}
                            size="sm"
                            onClick={() => goToPage(page)}
                            className="h-8 w-8 p-0 text-xs"
                          >
                            {page}
                          </Button>
                        )
                      })}
                    </div>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={goToNextPage}
                      disabled={currentPage === totalPages}
                      className="h-8 text-xs sm:text-sm flex-1 sm:flex-initial bg-transparent"
                    >
                      <span className="hidden xs:inline">Suiv.</span>
                      <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 sm:ml-1" />
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-[96vw] sm:max-w-[90vw] md:max-w-3xl lg:max-w-4xl max-h-[92vh] sm:max-h-[95vh] overflow-hidden p-0">
          {selectedPost && (
            <div className="flex flex-col h-full max-h-[92vh] sm:max-h-[95vh]">
              {/* Header avec image */}
              <div className="relative h-40 sm:h-48 md:h-56 lg:h-64 bg-gradient-to-br from-primary/20 to-primary/5 overflow-hidden flex-shrink-0">
                {selectedPost.images && selectedPost.images.length > 0 ? (
                  <img
                    src={selectedPost.images[0] || "/placeholder.svg"}
                    alt={selectedPost.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.onerror = null
                      e.currentTarget.src = "/placeholder.svg"
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Building className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 text-muted-foreground" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 lg:p-6 text-white">
                  <DialogHeader>
                    <DialogTitle className="text-base sm:text-xl md:text-2xl lg:text-3xl font-bold text-white mb-1.5 sm:mb-2 line-clamp-2">
                      {selectedPost.title}
                    </DialogTitle>
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 lg:gap-3">
                      <Badge
                        variant={selectedPost.status === "en cours" ? "default" : "secondary"}
                        className="text-[10px] sm:text-xs"
                      >
                        {selectedPost.status}
                      </Badge>
                      <span className="flex items-center gap-1 text-[10px] sm:text-xs lg:text-sm">
                        <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
                        {selectedPost.localisation}
                      </span>
                    </div>
                  </DialogHeader>
                </div>
              </div>

              {/* Contenu scrollable */}
              <div className="flex-1 overflow-y-auto p-3 sm:p-4 lg:p-6 space-y-3 sm:space-y-4 lg:space-y-6">
                {/* Prix */}
                <div className="flex items-center justify-center p-3 sm:p-4 lg:p-6 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 rounded-lg">
                  <div className="text-center">
                    <p className="text-[10px] sm:text-xs text-muted-foreground mb-0.5 sm:mb-1">Prix</p>
                    <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-primary">
                      {formatPrice(selectedPost.price)}
                    </p>
                  </div>
                </div>

                {/* Informations principales */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
                  <div className="flex flex-col items-center p-2.5 sm:p-3 lg:p-4 bg-muted/50 rounded-lg border border-border">
                    <Home className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 mb-1.5 sm:mb-2 text-primary" />
                    <span className="text-[10px] sm:text-xs text-muted-foreground mb-0.5 sm:mb-1">Type</span>
                    <span className="font-semibold text-[10px] sm:text-xs lg:text-sm capitalize text-center">
                      {selectedPost.type}
                    </span>
                  </div>

                  <div className="flex flex-col items-center p-2.5 sm:p-3 lg:p-4 bg-muted/50 rounded-lg border border-border">
                    <Maximize className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 mb-1.5 sm:mb-2 text-primary" />
                    <span className="text-[10px] sm:text-xs text-muted-foreground mb-0.5 sm:mb-1">Surface</span>
                    <span className="font-semibold text-[10px] sm:text-xs lg:text-sm">{selectedPost.surface} m²</span>
                  </div>

                  <div className="flex flex-col items-center p-2.5 sm:p-3 lg:p-4 bg-muted/50 rounded-lg border border-border">
                    <Bed className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 mb-1.5 sm:mb-2 text-primary" />
                    <span className="text-[10px] sm:text-xs text-muted-foreground mb-0.5 sm:mb-1">Chambres</span>
                    <span className="font-semibold text-[10px] sm:text-xs lg:text-sm">{selectedPost.chambres}</span>
                  </div>

                  <div className="flex flex-col items-center p-2.5 sm:p-3 lg:p-4 bg-muted/50 rounded-lg border border-border">
                    <Bath className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 mb-1.5 sm:mb-2 text-primary" />
                    <span className="text-[10px] sm:text-xs text-muted-foreground mb-0.5 sm:mb-1">SDB</span>
                    <span className="font-semibold text-[10px] sm:text-xs lg:text-sm">
                      {selectedPost.salle_de_bain}
                    </span>
                  </div>
                </div>

                {/* Galerie d'images */}
                {selectedPost.images && selectedPost.images.length > 1 && (
                  <div>
                    <h3 className="font-semibold text-sm sm:text-base lg:text-lg mb-2 sm:mb-3">Photos</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
                      {selectedPost.images.slice(1, 7).map((image, index) => (
                        <div key={index} className="aspect-video bg-muted rounded-lg overflow-hidden">
                          <img
                            src={image || "/placeholder.svg"}
                            alt={`Image ${index + 2}`}
                            className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                            onError={(e) => {
                              e.currentTarget.onerror = null
                              e.currentTarget.src = "/placeholder.svg"
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Description */}
                <div>
                  <h3 className="font-semibold text-sm sm:text-base lg:text-lg mb-1.5 sm:mb-2">Description</h3>
                  <p className="text-xs sm:text-sm lg:text-base text-muted-foreground leading-relaxed whitespace-pre-line">
                    {selectedPost.description}
                  </p>
                </div>

                {/* Localisation complète */}
                <div>
                  <h3 className="font-semibold text-sm sm:text-base lg:text-lg mb-1.5 sm:mb-2 flex items-center gap-1.5 sm:gap-2">
                    <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5 text-primary" />
                    Localisation
                  </h3>
                  <div className="bg-muted/50 p-2.5 sm:p-3 lg:p-4 rounded-lg space-y-0.5 sm:space-y-1">
                    <p className="font-medium text-xs sm:text-sm lg:text-base">{selectedPost.localisation}</p>
                    <p className="text-[10px] sm:text-xs lg:text-sm text-muted-foreground">
                      {selectedPost.adresse_complet}
                    </p>
                  </div>
                </div>

                {/* Équipements */}
                {selectedPost.equipement && selectedPost.equipement.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-sm sm:text-base lg:text-lg mb-2 sm:mb-3">Équipements</h3>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {selectedPost.equipement.map((equip, index) => (
                        <Badge
                          key={index}
                          variant="outline"
                          className="px-2 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-xs lg:text-sm"
                        >
                          {equip}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* Date de publication */}
                <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs lg:text-sm text-muted-foreground pt-3 sm:pt-4 border-t">
                  <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span>Publié le {formatDate(selectedPost.created_at)}</span>
                </div>
              </div>

              {/* Footer avec boutons - Sticky */}
              <div className="flex-shrink-0 p-3 sm:p-4 lg:p-6 border-t bg-background/95 backdrop-blur-sm">
                <div className="flex flex-col-reverse sm:flex-row gap-2 sm:gap-3 sm:justify-between">
                  <Button
                    variant="destructive"
                    onClick={(e) => {
                      setIsDialogOpen(false)
                      handleDeleteClick(selectedPost, e)
                    }}
                    className="w-full sm:w-auto text-xs sm:text-sm h-9"
                    size="sm"
                  >
                    <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
                    Supprimer
                  </Button>
                  <div className="flex flex-col-reverse sm:flex-row gap-2 sm:gap-3">
                    <Button
                      variant="outline"
                      onClick={() => setIsDialogOpen(false)}
                      className="w-full sm:w-auto text-xs sm:text-sm h-9"
                      size="sm"
                    >
                      Fermer
                    </Button>
                    <Link href={`/dashboard/posts/${selectedPost.id}/edit`} className="w-full sm:w-auto">
                      <Button className="w-full text-xs sm:text-sm h-9" size="sm">
                        <Edit className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
                        Modifier
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Modal de confirmation de suppression */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent className="max-w-[90vw] sm:max-w-md">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-base sm:text-lg">Confirmer la suppression</AlertDialogTitle>
            <AlertDialogDescription className="text-xs sm:text-sm">
              Êtes-vous sûr de vouloir supprimer le bien immobilier{" "}
              <span className="font-semibold">"{postToDelete?.title}"</span> ? Cette action est irréversible et toutes
              les données associées seront définitivement supprimées.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-col sm:flex-row gap-2">
            <AlertDialogCancel className="w-full sm:w-auto text-xs sm:text-sm">Annuler</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDelete}
              className="w-full sm:w-auto bg-destructive text-destructive-foreground hover:bg-destructive/90 text-xs sm:text-sm"
            >
              Supprimer
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
