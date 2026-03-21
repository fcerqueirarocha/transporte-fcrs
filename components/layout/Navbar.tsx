"use client"

import { signOut } from "next-auth/react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { LogOut, Settings, User, CreditCard } from "lucide-react"
import { useRouter } from "next/navigation"

interface NavbarUser {
  name: string | null
  email: string
  image: string | null
  plan: string
}

export function Navbar({ user }: { user: NavbarUser }) {
  const router = useRouter()

  return (
    <header className="h-14 border-b border-border bg-background/95 backdrop-blur flex items-center px-4 md:px-6 flex-shrink-0">
      <div className="flex-1" />
      <div className="flex items-center gap-3">
        <Badge
          className={
            user.plan === "PRO"
              ? "bg-primary text-primary-foreground text-xs"
              : user.plan === "TRIAL"
              ? "bg-accent/20 text-accent-foreground border-accent/30 text-xs"
              : "bg-muted text-muted-foreground text-xs"
          }
        >
          {user.plan}
        </Badge>

        <DropdownMenu>
          <DropdownMenuTrigger>
            <div className="rounded-full cursor-pointer hover:opacity-80 transition-opacity">
              <Avatar className="w-8 h-8">
                <AvatarImage src={user.image || undefined} alt={user.name || ""} />
                <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                  {user.name?.charAt(0).toUpperCase() || user.email.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">{user.name || "Usuário"}</p>
                <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => router.push("/settings")}>
              <User className="mr-2 h-4 w-4" />
              Perfil
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => router.push("/settings/billing")}>
              <CreditCard className="mr-2 h-4 w-4" />
              Assinatura
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => router.push("/settings")}>
              <Settings className="mr-2 h-4 w-4" />
              Configurações
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              variant="destructive"
              onClick={() => signOut({ callbackUrl: "/" })}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Sair
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
