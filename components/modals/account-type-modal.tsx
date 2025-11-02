"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Building2, User } from "lucide-react"

interface AccountTypeModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSelectType: (type: "particulier" | "agence") => void
}

export function AccountTypeModal({ open, onOpenChange, onSelectType }: AccountTypeModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl md:text-2xl">Choisissez votre type de compte</DialogTitle>
          <DialogDescription>Sélectionnez le type de compte qui correspond à vos besoins</DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 gap-4 py-4">
          <Button
            onClick={() => onSelectType("particulier")}
            variant="outline"
            className="h-auto flex-col gap-3 p-6 hover:border-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950"
          >
            <User className="h-12 w-12 text-blue-600" />
            <div className="text-center">
              <div className="font-semibold text-lg">Particulier</div>
              <div className="text-sm text-muted-foreground mt-1">7.000 FCFA/mois</div>
              <div className="text-xs text-muted-foreground mt-2">Pour les propriétaires individuels</div>
            </div>
          </Button>
          <Button
            onClick={() => onSelectType("agence")}
            variant="outline"
            className="h-auto flex-col gap-3 p-6 hover:border-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950"
          >
            <Building2 className="h-12 w-12 text-blue-600" />
            <div className="text-center">
              <div className="font-semibold text-lg">Agence</div>
              <div className="text-sm text-muted-foreground mt-1">20.000 FCFA/mois</div>
              <div className="text-xs text-muted-foreground mt-2">Pour les agences immobilières</div>
            </div>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

