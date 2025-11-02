"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PropertySearch } from "@/components/property-search"

export default function PropertiesPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Recherche de biens</h1>
          <p className="text-lg text-muted-foreground">Trouvez le bien immobilier qui correspond à vos critères</p>
        </div>
        <PropertySearch />
      </div>
      <Footer />
    </main>
  )
}

