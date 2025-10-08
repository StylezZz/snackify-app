"use client"

import { ColumnDef } from "@tanstack/react-table"
import { ArrowUpDown, MoreHorizontal, Eye, Edit, Trash2, AlertCircle, DollarSign } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { User } from "@/lib/types"
import { cn } from "@/lib/utils"

// Función para verificar si el estudiante está fuera del rango escolar
function isOutOfSchool(user: User): boolean {
  if (!user?.gradeLevel || !user?.gradeNumber) return false
  
  if (user.gradeLevel === 'primaria' && user.gradeNumber > 6) return true
  if (user.gradeLevel === 'secundaria' && user.gradeNumber > 5) return true
  if (user.gradeLevel === 'graduado') return true
  
  return false
}

// Función para formatear el nivel escolar
function formatGradeLevel(user: User): string {
  if (!user?.gradeLevel || !user?.gradeNumber) return 'N/A'
  
  if (user.gradeLevel === 'primaria') {
    return `Primaria ${user.gradeNumber}°`
  } else if (user.gradeLevel === 'secundaria') {
    return `Secundaria ${user.gradeNumber}°`
  } else {
    return 'Graduado'
  }
}

// Tipo para las acciones
type ColumnActionsType = {
  onViewDetails?: (user: User) => void
  onEdit?: (user: User) => void
  onViewUnpaidOrders?: (user: User) => void
  onDelete?: (user: User) => void
}

export const createColumns = (actions?: ColumnActionsType): ColumnDef<User>[] => [
  {
    accessorKey: "name",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Nombre
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => {
      const user = row.original
      
      return (
        <div className="flex items-center gap-3">
          <div className={cn(
            "w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm",
            user.role === 'admin' 
              ? 'bg-gradient-to-br from-purple-500 to-pink-500' 
              : 'bg-gradient-to-br from-blue-500 to-cyan-500'
          )}>
            {user.name?.split(' ').map(n => n[0]).join('').substring(0, 2) || '??'}
          </div>
          <div>
            <div className="font-medium">{user.name || 'Sin nombre'}</div>
            <div className="text-sm text-muted-foreground">{user.email || 'Sin email'}</div>
          </div>
        </div>
      )
    },
  },
  {
    accessorKey: "studentId",
    header: "Código",
    cell: ({ row }) => {
      const studentId = row.getValue("studentId") as string
      return studentId ? (
        <span className="font-mono text-sm">{studentId}</span>
      ) : (
        <span className="text-muted-foreground">N/A</span>
      )
    },
  },
  {
    accessorKey: "gradeLevel",
    header: "Nivel Escolar", 
    cell: ({ row }) => {
      const user = row.original
      const outOfSchool = isOutOfSchool(user)
      
      return (
        <div className="flex items-center gap-2">
          <Badge 
            variant={outOfSchool ? "destructive" : "secondary"}
            className={cn(
              outOfSchool && "bg-red-100 text-red-700 hover:bg-red-200"
            )}
          >
            {formatGradeLevel(user)}
          </Badge>
          {outOfSchool && (
            <AlertCircle className="h-4 w-4 text-red-500" />
          )}
        </div>
      )
    },
  },
  {
    accessorKey: "role",
    header: "Rol",
    cell: ({ row }) => {
      const role = row.getValue("role") as string
      
      return (
        <Badge 
          variant={role === 'admin' ? 'default' : 'secondary'}
          className={role === 'admin' 
            ? 'bg-gradient-to-r from-purple-500 to-pink-500' 
            : 'bg-blue-100 text-blue-700'
          }
        >
          {role === 'admin' ? 'Admin' : 'Estudiante'}
        </Badge>
      )
    },
  },
  {
    accessorKey: "status",
    header: "Estado",
    cell: ({ row }) => {
      const status = row.getValue("status") as string
      const user = row.original
      const outOfSchool = isOutOfSchool(user)
      
      const displayStatus = outOfSchool ? 'inactive' : status
      
      return (
        <Badge 
          variant={displayStatus === 'active' ? 'default' : 'destructive'}
          className={displayStatus === 'active' 
            ? 'bg-green-100 text-green-700' 
            : 'bg-red-100 text-red-700'
          }
        >
          {displayStatus === 'active' ? 'Activo' : 'Inactivo'}
        </Badge>
      )
    },
  },
  {
    accessorKey: "unpaidOrders",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Fiados
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => {
      const unpaidOrders = row.getValue("unpaidOrders") as number
      const user = row.original
      const pendingAmount = user?.pendingAmount || 0
      
      if (!unpaidOrders || unpaidOrders === 0) {
        return <span className="text-muted-foreground">-</span>
      }
      
      return (
        <div className="flex items-center gap-2">
          <Badge variant="destructive" className="bg-orange-100 text-orange-700">
            {unpaidOrders} pedido{unpaidOrders > 1 ? 's' : ''}
          </Badge>
          <span className="text-sm font-medium text-orange-600">
            S/. {pendingAmount.toFixed(2)}
          </span>
        </div>
      )
    },
  },
  {
    accessorKey: "totalOrders",
    header: "Pedidos Totales",
    cell: ({ row }) => {
      const total = row.getValue("totalOrders") as number
      return <span className="font-medium">{total || 0}</span>
    },
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const user = row.original

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Abrir menú</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Acciones</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(user.id || '')}
            >
              Copiar ID
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => actions?.onViewDetails?.(user)}>
              <Eye className="mr-2 h-4 w-4" />
              Ver detalles
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => actions?.onEdit?.(user)}>
              <Edit className="mr-2 h-4 w-4" />
              Editar usuario
            </DropdownMenuItem>
            {user.unpaidOrders && user.unpaidOrders > 0 && (
              <DropdownMenuItem onClick={() => actions?.onViewUnpaidOrders?.(user)}>
                <DollarSign className="mr-2 h-4 w-4" />
                Ver pedidos fiados
              </DropdownMenuItem>
            )}
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              className="text-red-600"
              onClick={() => actions?.onDelete?.(user)}
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Eliminar usuario
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]