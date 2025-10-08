"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { User } from "@/lib/types"
import { Edit, Save } from "lucide-react"
import { toast } from "sonner"

interface EditUserModalProps {
  user: User | null
  isOpen: boolean
  onClose: () => void
  onSave?: (updatedUser: User) => void
}

export function EditUserModal({ user, isOpen, onClose, onSave }: EditUserModalProps) {
  const [formData, setFormData] = useState<Partial<User>>({})
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name,
        email: user.email,
        studentId: user.studentId,
        faculty: user.faculty,
        role: user.role,
        status: user.status,
        gradeLevel: user.gradeLevel,
        gradeNumber: user.gradeNumber,
      })
    }
  }, [user])

  if (!user) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // Simular guardado
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const updatedUser: User = {
        ...user,
        ...formData,
      } as User

      if (onSave) {
        onSave(updatedUser)
      }

      toast.success('Usuario actualizado correctamente')
      onClose()
    } catch (error) {
        console.log(error);
      toast.error('Error al actualizar usuario')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Edit className="h-6 w-6 text-blue-600" />
            </div>
            Editar Usuario
          </DialogTitle>
          <DialogDescription>
            Actualiza la información del usuario
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Nombre */}
            <div className="space-y-2">
              <Label htmlFor="name">Nombre completo *</Label>
              <Input
                id="name"
                value={formData.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Juan Pérez"
                required
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email || ''}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="juan@ejemplo.com"
                required
              />
            </div>

            {/* Código de Estudiante */}
            <div className="space-y-2">
              <Label htmlFor="studentId">Código de Estudiante</Label>
              <Input
                id="studentId"
                value={formData.studentId || ''}
                onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                placeholder="20201234"
              />
            </div>

            {/* Facultad */}
            <div className="space-y-2">
              <Label htmlFor="faculty">Facultad</Label>
              <Input
                id="faculty"
                value={formData.faculty || ''}
                onChange={(e) => setFormData({ ...formData, faculty: e.target.value })}
                placeholder="Ingeniería de Sistemas"
              />
            </div>

            {/* Nivel Escolar */}
            <div className="space-y-2">
              <Label htmlFor="gradeLevel">Nivel Escolar</Label>
              <Select
                value={formData.gradeLevel || ''}
                onValueChange={(value: 'primaria' | 'secundaria' | 'graduado') => 
                  setFormData({ ...formData, gradeLevel: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar nivel" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="primaria">Primaria</SelectItem>
                  <SelectItem value="secundaria">Secundaria</SelectItem>
                  <SelectItem value="graduado">Graduado</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Grado */}
            <div className="space-y-2">
              <Label htmlFor="gradeNumber">Grado</Label>
              <Input
                id="gradeNumber"
                type="number"
                min="1"
                max={formData.gradeLevel === 'primaria' ? 6 : 5}
                value={formData.gradeNumber || ''}
                onChange={(e) => setFormData({ ...formData, gradeNumber: parseInt(e.target.value) })}
                placeholder="1-6"
                disabled={!formData.gradeLevel || formData.gradeLevel === 'graduado'}
              />
            </div>

            {/* Rol */}
            <div className="space-y-2">
              <Label htmlFor="role">Rol *</Label>
              <Select
                value={formData.role || ''}
                onValueChange={(value: 'user' | 'admin') => 
                  setFormData({ ...formData, role: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar rol" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="user">Estudiante</SelectItem>
                  <SelectItem value="admin">Administrador</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Estado */}
            <div className="space-y-2">
              <Label htmlFor="status">Estado *</Label>
              <Select
                value={formData.status || ''}
                onValueChange={(value: 'active' | 'inactive') => 
                  setFormData({ ...formData, status: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Activo</SelectItem>
                  <SelectItem value="inactive">Inactivo</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={onClose} disabled={isLoading}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>Guardando...</>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Guardar Cambios
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}