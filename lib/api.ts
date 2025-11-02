// API client pour le backend immobilier
const API_BASE_URL = "https://immobilier-api-u1by.onrender.com"

export interface LoginRequest {
  username: string
  password: string
}

export interface UserCreate {
  name: string
  email: string
  agence: string
  contact: string
  password: string
}

export interface UserOut {
  id: string
  name: string
  email: string
  agence: string
  contact: string
  created_at: string
}

export interface Token {
  access_token: string
  token_type: string
}

export interface UserRequest {
  name: string
  email: string
  agence: string
  contact: string
}

export interface PropertyCreate {
  title: string
  price: number
  type: string
  localisation: string
  adresse_complet: string
  description: string
  surface: number
  chambres: number
  salle_de_bain: number
  equipement: string[]
  images: string[]
}

export interface PropertyOwner {
  name: string
  email: string
  agence: string
  contact: string
}

export interface PropertyOut {
  id: string
  title: string
  price: number
  type: string
  localisation: string
  adresse_complet: string
  description: string
  surface: number
  chambres: number
  salle_de_bain: number
  equipement: string[]
  images: string[]
  owner_id?: string
  status: string
  created_at: string
  owner?: PropertyOwner
}

export interface PropertyUpdate {
  title?: string
  price?: number
  type?: string
  localisation?: string
  adresse_complet?: string
  description?: string
  surface?: number
  chambres?: number
  salle_de_bain?: number
  equipement?: string
  status?: string
  images?: string[]
}

export interface UserUpdateContact {
  contact: string
}

class ApiClient {
  private baseUrl: string
  private token: string | null = null

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl
    if (typeof window !== "undefined") {
      this.token = localStorage.getItem("access_token")
    }
  }

  setToken(token: string) {
    this.token = token
    if (typeof window !== "undefined") {
      localStorage.setItem("access_token", token)
    }
  }

  clearToken() {
    this.token = null
    if (typeof window !== "undefined") {
      localStorage.removeItem("access_token")
    }
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`
    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...options.headers,
    }

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`
    }

    const response = await fetch(url, {
      ...options,
      headers,
    })

    if (!response.ok) {
      const error = await response.text()
      throw new Error(`API Error: ${response.status} - ${error}`)
    }

    return response.json()
  }

  // ------------------ AUTH ------------------
  async login(credentials: LoginRequest): Promise<Token> {
    const formData = new FormData()
    formData.append("username", credentials.username)
    formData.append("password", credentials.password)

    const response = await fetch(`${this.baseUrl}/auth/login`, {
      method: "POST",
      body: formData,
    })

    if (!response.ok) {
      if (response.status === 403) {
        throw new Error("Email ou mot de passe incorrect")
      }
      const error = await response.text()
      throw new Error(`Login failed: ${response.status} - ${error}`)
    }

    const token = await response.json()
    this.setToken(token.access_token)
    return token
  }

  // ------------------ UTILISATEURS ------------------
  async createUser(userData: UserCreate): Promise<UserOut> {
    return this.request<UserOut>("/users/create", {
      method: "POST",
      body: JSON.stringify(userData),
    })
  }

  async getUserProfile(): Promise<UserOut> {
    return this.request<UserOut>("/users/profil")
  }

  async getAllUsers(): Promise<UserOut[]> {
    return this.request<UserOut[]>("/users/all")
  }

  async updateUserContact(contact: string): Promise<UserOut> {
    return this.request<UserOut>("/users/contact", {
      method: "PATCH",
      body: JSON.stringify({ contact }),
    })
  }

  // ------------------ PROPRIÉTÉS ------------------
  async createProperty(data: PropertyCreate): Promise<PropertyOut> {
    const formData = new FormData()

    console.log("[v0] Creating property with data:", data)

    // Add all required fields
    formData.append("title", data.title)
    formData.append("price", data.price.toString())
    formData.append("type", data.type)
    formData.append("localisation", data.localisation)
    formData.append("adresse_complet", data.adresse_complet)
    formData.append("description", data.description)
    formData.append("surface", data.surface.toString())
    formData.append("chambres", data.chambres.toString())
    formData.append("salle_de_bain", data.salle_de_bain.toString())

    const equipementJson = JSON.stringify(data.equipement)
    const imagesJson = JSON.stringify(data.images)

    console.log("[v0] Equipement JSON:", equipementJson)
    console.log("[v0] Images JSON:", imagesJson)

    formData.append("equipement", equipementJson)
    formData.append("images", imagesJson)

    formData.append("status", "en cours")

    console.log("[v0] FormData entries:")
    for (const [key, value] of formData.entries()) {
      console.log(`[v0] ${key}:`, value)
    }

    const response = await fetch(`${this.baseUrl}/posts/create`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.token}`,
      },
      body: formData,
    })

    if (!response.ok) {
      const error = await response.text()
      console.error("[v0] Property creation error:", error)
      throw new Error(`Property creation failed: ${response.status} - ${error}`)
    }

    const result = await response.json()
    console.log("[v0] Property created successfully:", result)
    return result
  }

  async updateProperty(id: string, data: PropertyUpdate): Promise<PropertyOut> {
    console.log("[v0] Updating property with data:", data)

    const formData = new FormData()

    if (data.title !== undefined) formData.append("title", data.title)
    if (data.price !== undefined) formData.append("price", data.price.toString())
    if (data.type !== undefined) formData.append("type", data.type)
    if (data.localisation !== undefined) formData.append("localisation", data.localisation)
    if (data.adresse_complet !== undefined) formData.append("adresse_complet", data.adresse_complet)
    if (data.description !== undefined) formData.append("description", data.description)
    if (data.surface !== undefined) formData.append("surface", data.surface.toString())
    if (data.chambres !== undefined) formData.append("chambres", data.chambres.toString())
    if (data.salle_de_bain !== undefined) formData.append("salle_de_bain", data.salle_de_bain.toString())

    // Handle equipement - convert to JSON string if it's a string (comma-separated)
    if (data.equipement !== undefined) {
      // If it's already a string with commas, split it into array
      const equipementArray =
        typeof data.equipement === "string"
          ? data.equipement
              .split(",")
              .map((e) => e.trim())
              .filter((e) => e.length > 0)
          : [data.equipement]
      formData.append("equipement", JSON.stringify(equipementArray))
    }

    // Handle images - send as JSON string
    if (data.images !== undefined) {
      formData.append("images", JSON.stringify(data.images))
    }

    const response = await fetch(`${this.baseUrl}/posts/${id}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${this.token}`,
        // Don't set Content-Type - let browser set it with boundary for FormData
      },
      body: formData,
    })

    if (!response.ok) {
      const error = await response.text()
      console.error("[v0] Property update error:", error)
      throw new Error(`Property update failed: ${response.status} - ${error}`)
    }

    const result = await response.json()
    console.log("[v0] Property updated successfully:", result)
    return result
  }

  async deleteProperty(id: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/posts/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${this.token}`,
      },
    })

    if (!response.ok) {
      const error = await response.text()
      throw new Error(`Property deletion failed: ${response.status} - ${error}`)
    }
  }

  async getAllProperties(): Promise<PropertyOut[]> {
    return this.request<PropertyOut[]>("/posts/public/all")
  }

  async getMyProperties(): Promise<PropertyOut[]> {
    return this.request<PropertyOut[]>("/posts/my-properties")
  }

  async getProperty(id: string): Promise<PropertyOut> {
    return this.request<PropertyOut>(`/posts/public/${id}`)
  }

  async updatePropertyStatus(id: string, status: string): Promise<PropertyOut> {
    return this.request<PropertyOut>(`/posts/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    })
  }

  async sendUserRequest(requestData: UserRequest): Promise<{ message: string }> {
    return this.request<{ message: string }>("/users/send-request", {
      method: "POST",
      body: JSON.stringify(requestData),
    })
  }

  async uploadImage(file: File): Promise<string> {
    const formData = new FormData()
    formData.append("file", file)

    const response = await fetch(`${this.baseUrl}/upload/image`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.token}`,
      },
      body: formData,
    })

    if (!response.ok) {
      const error = await response.text()
      throw new Error(`Image upload failed: ${response.status} - ${error}`)
    }

    const result = await response.json()
    return result.url
  }
}

export const apiClient = new ApiClient()
