"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import { AccountRequestModal } from "@/components/account-request-modal"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useState } from "react"

export function PricingSection() {
  const [modalOpen, setModalOpen] = useState(false)
  const [typeModalOpen, setTypeModalOpen] = useState(false)
  const [selectedType, setSelectedType] = useState<string | null>(null)

  const plans = [
    {
      name: "Gratuit",
      price: "0",
      description: "Pour découvrir la plateforme",
      features: [
        "Accès au catalogue de biens",
        "Recherche de propriétés",
        "Consultation des annonces",
        "Contact limité avec les agences",
      ],
      badge: null,
    },
    {
      name: "Pro",
      price: null,
      description: "Pour les professionnels et particuliers",
      features: [
        "Toutes les fonctionnalités Gratuit",
        "Publication illimitée d'annonces",
        "Contact direct illimité",
        "Statistiques détaillées",
        "Support prioritaire",
      ],
      badge: "Populaire",
    },
  ]

  const handleAccountRequest = () => {
    setTypeModalOpen(true)
  }

  const handleTypeSelect = (type: string) => {
    setSelectedType(type)
    setTypeModalOpen(false)
    setModalOpen(true)
  }

  return (
    <section className="py-12 md:py-16 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            <span className="hidden sm:inline">Nos Tarifs</span>
            <span className="sm:hidden">Tarifs</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            <span className="hidden sm:inline">Choisissez le plan qui correspond à vos besoins immobiliers</span>
            <span className="sm:hidden">Choisissez votre plan</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative border-2 ${
                plan.badge ? "border-blue-600 shadow-lg" : "border-border"
              } hover:shadow-xl transition-shadow duration-300`}
            >
              {plan.badge && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-4 py-1">
                  {plan.badge}
                </Badge>
              )}
              <CardHeader className="text-center pb-4 md:pb-6">
                <CardTitle className="text-xl md:text-2xl font-bold text-foreground mb-2">{plan.name}</CardTitle>
                <p className="text-sm md:text-base text-muted-foreground">{plan.description}</p>
              </CardHeader>
              <CardContent className="space-y-4 md:space-y-6">
                {/* Prix */}
                <div className="text-center">
                  {plan.price !== null ? (
                    <div className="flex items-baseline justify-center">
                      <span className="text-3xl md:text-4xl font-extrabold text-blue-600">{plan.price}</span>
                      <span className="text-lg md:text-xl text-muted-foreground ml-2">FCFA</span>
                    </div>
                  ) : (
                    <div className="text-center text-lg font-semibold text-blue-600">
                      Sur demande
                    </div>
                  )}
                </div>

                {/* Fonctionnalités */}
                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <Check className="h-5 w-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-sm md:text-base text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4">
                  <Button
                    onClick={() =>
                      plan.price === "0" ? setModalOpen(true) : handleAccountRequest()
                    }
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 md:py-3 text-sm md:text-base transition-colors duration-200"
                  >
                    {plan.price === "0" ? "Commencer gratuitement" : "Demander un compte"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Modal de choix du type de compte */}
      <Dialog open={typeModalOpen} onOpenChange={setTypeModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Choisissez votre type de compte</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col space-y-4 mt-4">
            <Button onClick={() => handleTypeSelect("Particulier")} variant="outline">
              👤 Particulier
            </Button>
            <Button onClick={() => handleTypeSelect("Agence")} variant="outline">
              🏢 Agence
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Modal de demande de compte */}
      <AccountRequestModal
        {...({ open: modalOpen, onOpenChange: setModalOpen, accountType: selectedType } as any)}
      />
    </section>
  )
}
