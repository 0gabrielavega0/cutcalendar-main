import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { CalendarIcon, UploadIcon } from 'lucide-react'

export default function PerfilBarbero() {
  const [nombre, setNombre] = useState('')
  const [horario, setHorario] = useState('')
  const [diasCerrado, setDiasCerrado] = useState<string[]>([])
  const [imagenes, setImagenes] = useState<string[]>([])

  const diasSemana = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo']

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagenes([...imagenes, reader.result as string])
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="container mx-auto p-4">
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Perfil del Barbero</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <Label htmlFor="nombre">Nombre</Label>
              <Input id="nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} />
            </div>
            <div>
              <Label htmlFor="horario">Horario de Trabajo</Label>
              <Input id="horario" value={horario} onChange={(e) => setHorario(e.target.value)} />
            </div>
            <div>
              <Label>Días Cerrado</Label>
              <div className="grid grid-cols-3 gap-2">
                {diasSemana.map((dia) => (
                  <div key={dia} className="flex items-center space-x-2">
                    <Checkbox
                      id={dia}
                      checked={diasCerrado.includes(dia)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setDiasCerrado([...diasCerrado, dia])
                        } else {
                          setDiasCerrado(diasCerrado.filter((d) => d !== dia))
                        }
                      }}
                    />
                    <label htmlFor={dia}>{dia}</label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Tablón de Trabajos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4 mb-4">
            {imagenes.map((img, index) => (
              <img key={index} src={img} alt={`Trabajo ${index + 1}`} className="w-full h-40 object-cover rounded" />
            ))}
          </div>
          <div className="flex items-center space-x-2">
            <Input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
              id="image-upload"
            />
            <Label htmlFor="image-upload" className="cursor-pointer">
              <Button variant="outline" className="cursor-pointer">
                <UploadIcon className="mr-2 h-4 w-4" /> Subir Imagen
              </Button>
            </Label>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Resumen del Perfil</CardTitle>
        </CardHeader>
        <CardContent>
          <p><strong>Nombre:</strong> {nombre}</p>
          <p><strong>Horario:</strong> {horario}</p>
          <p><strong>Días Cerrado:</strong> {diasCerrado.join(', ')}</p>
          <p><strong>Imágenes Subidas:</strong> {imagenes.length}</p>
        </CardContent>
      </Card>
    </div>
  )
}