"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Smartphone } from "lucide-react"

interface PaymentMethodModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSelectMethod: (method: "wave" | "orange") => void
  accountType: "particulier" | "agence" | null
}

export function PaymentMethodModal({ open, onOpenChange, onSelectMethod, accountType }: PaymentMethodModalProps) {
  const amount = accountType === "particulier" ? "7000" : "20000"

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl md:text-2xl">Choisissez votre mode de paiement</DialogTitle>
          <DialogDescription>
            Montant à payer : <span className="font-semibold text-foreground">{amount} FCFA</span>
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 gap-4 py-4">
          <Button
            onClick={() => onSelectMethod("wave")}
            variant="outline"
            className="h-auto flex-col gap-3 p-6 hover:border-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950"
          >
            <div className="h-12 w-12 rounded-full bg-blue-600 flex items-center justify-center">
              <Smartphone className="h-6 w-6 text-white" />
            </div>
            <div className="text-center">
              <div className="font-semibold text-lg">Wave</div>
              <div className="text-xs text-muted-foreground mt-1">Paiement mobile sécurisé</div>
            </div>
          </Button>
          <Button
            onClick={() => onSelectMethod("orange")}
            variant="outline"
            className="h-auto flex-col gap-3 p-6 hover:border-orange-600 hover:bg-orange-50 dark:hover:bg-orange-950"
          >
            <div className="h-12 w-12 rounded-full bg-orange-600 flex items-center justify-center">
              <Smartphone className="h-6 w-6 text-white" />
            </div>
            <div className="text-center">
              <div className="font-semibold text-lg">Orange Money</div>
              <div className="text-xs text-muted-foreground mt-1">Paiement mobile sécurisé</div>
            </div>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

