"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Building, TrendingUp, Users, Eye, ChevronLeft, ChevronRight } from "lucide-react"
import { apiClient, type PropertyOut } from "@/lib/api"

export default function DashboardPage() {
  const router = useRouter()
  const [posts, setPosts] = useState<PropertyOut[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 5

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const userPosts = await apiClient.getMyProperties()
        setPosts(userPosts)
      } catch (error) {
        console.error("Error fetching posts:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchPosts()
  }, [])

  // Fonction pour formater les montants en CFA
  const formatCFA = (amount: number, compact: boolean = false): string => {
    return new Intl.NumberFormat("fr-FR", {
      style: "decimal",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
      notation: compact ? "compact" : "standard",
    }).format(amount) + " CFA"
  }

  // Pagination
  const totalPages = Math.ceil(posts.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentPosts = posts.slice(startIndex, endIndex)

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1)
    }
  }

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
    }
  }

  const handlePostClick = (postId: string) => {
    router.push(`/dashboard/posts?id=${postId}`)
  }

  const stats = [
    {
      title: "Total des biens",
      value: posts.length.toString(),
      icon: Building,
      color: "text-blue-600",
    },
    {
      title: "Biens actifs",
      value: posts.filter((p) => p.status === "en cours").length.toString(),
      icon: TrendingUp,
      color: "text-green-600",
    },
    {
      title: "Valeur totale",
      value: formatCFA(posts.reduce((sum, post) => sum + post.price, 0), true),
      icon: Eye,
      color: "text-purple-600",
    },
    {
      title: "Prix moyen",
      value: posts.length > 0 
        ? formatCFA(posts.reduce((sum, post) => sum + post.price, 0) / posts.length, true)
        : "0 CFA",
      icon: Users,
      color: "text-orange-600",
    },
  ]

  if (isLoading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-foreground">Vue d'ensemble</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <div className="animate-pulse">
                  <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                  <div className="h-8 bg-muted rounded w-1/2"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Vue d'ensemble</h1>
        <p className="text-muted-foreground">Gérez vos biens immobiliers en toute simplicité</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                </div>
                <div className={`p-2 rounded-full bg-muted ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Biens récents</CardTitle>
          </CardHeader>
          <CardContent>
            {posts.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">Aucun bien immobilier pour le moment</p>
            ) : (
              <div className="space-y-4">
                {currentPosts.map((post) => (
                  <div
                    key={post.id}
                    onClick={() => handlePostClick(post.id)}
                    className="flex items-center justify-between p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50 hover:border-primary/50 transition-all"
                  >
                    <div>
                      <h4 className="font-medium text-foreground">{post.title}</h4>
                      <p className="text-sm text-muted-foreground">{post.localisation}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-foreground">
                        {formatCFA(post.price)}
                      </p>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        post.status === "en cours" 
                          ? "bg-green-100 text-green-700" 
                          : post.status === "vendu"
                          ? "bg-red-100 text-red-700"
                          : post.status === "loué"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-gray-100 text-gray-700"
                      }`}>
                        {post.status}
                      </span>
                    </div>
                  </div>
                ))}

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-between pt-4 border-t">
                    <div className="text-sm text-muted-foreground">
                      Page {currentPage} sur {totalPages}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handlePrevPage}
                        disabled={currentPage === 1}
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleNextPage}
                        disabled={currentPage === totalPages}
                      >
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Répartition par type</CardTitle>
          </CardHeader>
          <CardContent>
            {posts.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">Aucune donnée disponible</p>
            ) : (
              <div className="space-y-3">
                {Object.entries(
                  posts.reduce(
                    (acc, post) => {
                      acc[post.type] = (acc[post.type] || 0) + 1
                      return acc
                    },
                    {} as Record<string, number>,
                  ),
                ).map(([type, count]) => (
                  <div key={type} className="flex items-center justify-between p-2 rounded hover:bg-muted/50 transition-colors">
                    <span className="text-sm text-foreground capitalize">{type}</span>
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-20 bg-muted rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary rounded-full transition-all"
                          style={{ width: `${(count / posts.length) * 100}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-muted-foreground w-8 text-right">{count}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}