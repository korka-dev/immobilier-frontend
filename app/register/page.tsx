import { RegisterForm } from "@/components/auth/register-form"
import Link from "next/link"
import Image from "next/image"

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center space-x-2">
            {/* Logo cercle avec image */}
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden flex items-center justify-center shadow-md">
              <Image
                src="/logo-concept-2.jpg" 
                alt="SunuVilla Logo"
                width={48}
                height={48}
                className="object-cover w-full h-full"
              />
            </div>
            <span className="font-semibold text-xl text-foreground">SunuVilla</span>
          </Link>
        </div>
        <RegisterForm />
      </div>
    </div>
  )
}

