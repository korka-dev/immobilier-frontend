"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { CheckCircle2, ExternalLink } from "lucide-react"
import Image from "next/image"

interface WavePaymentModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  amount: string
  onPaymentConfirmed: () => void
}

export function WavePaymentModal({ open, onOpenChange, amount, onPaymentConfirmed }: WavePaymentModalProps) {
  const paymentUrl = `https://pay.wave.com/m/M_sn_nipMFngsi-Fy/c/sn/?amount=${amount}`
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(paymentUrl)}`

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl md:text-2xl">Paiement Wave</DialogTitle>
          <DialogDescription>Scannez le QR code avec votre téléphone pour payer {amount} FCFA</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col items-center gap-6 py-4">
          {/* QR Code */}
          <div className="relative w-[300px] h-[300px] border-4 border-blue-600 rounded-lg overflow-hidden bg-white p-2">
            <Image
              src={qrCodeUrl || "/placeholder.svg"}
              alt="QR Code de paiement Wave"
              width={300}
              height={300}
              className="w-full h-full"
              unoptimized
            />
          </div>

          {/* Instructions */}
          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">1. Ouvrez l'application Wave sur votre téléphone</p>
            <p className="text-sm text-muted-foreground">2. Scannez ce QR code</p>
            <p className="text-sm text-muted-foreground">3. Confirmez le paiement de {amount} FCFA</p>
          </div>

          {/* Alternative link */}
          <Button variant="outline" className="w-full bg-transparent" onClick={() => window.open(paymentUrl, "_blank")}>
            <ExternalLink className="mr-2 h-4 w-4" />
            Ouvrir le lien de paiement
          </Button>

          {/* Confirmation button */}
          <Button onClick={onPaymentConfirmed} className="w-full bg-green-600 hover:bg-green-700">
            <CheckCircle2 className="mr-2 h-4 w-4" />
            J'ai effectué le paiement
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

