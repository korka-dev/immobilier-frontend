"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { PostsTable } from "@/components/dashboard/posts-table"
import { apiClient, type PropertyOut } from "@/lib/api"
import { Plus } from "lucide-react"

export default function PostsPage() {
  const [posts, setPosts] = useState<PropertyOut[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchPosts()
  }, [])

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

  const handleDelete = async (id: string) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer ce bien ?")) {
      try {
        await apiClient.deleteProperty(id)
        setPosts(posts.filter((post) => post.id !== id))
      } catch (error) {
        console.error("Error deleting post:", error)
      }
    }
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-foreground">Mes biens</h1>
          <Button disabled>
            <Plus className="w-4 h-4 mr-2" />
            Nouveau bien
          </Button>
        </div>
        <div className="animate-pulse">
          <div className="h-64 bg-muted rounded-lg"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Mes biens</h1>
          <p className="text-muted-foreground">Gérez tous vos biens immobiliers</p>
        </div>
      </div>

      <PostsTable posts={posts} onDelete={handleDelete} />
    </div>
  )
}
