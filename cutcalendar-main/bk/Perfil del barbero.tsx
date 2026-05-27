import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Star, Calendar } from "lucide-react"

const barberos = [
  {
    nombre: "Juan Pérez",
    imagen: "/placeholder.svg?height=100&width=100",
    descripcion: "Con más de 15 años de experiencia, me especializo en cortes clásicos que nunca pasan de moda. Mi atención al detalle asegura que saldrás luciendo impecable y sintiéndote confiado.",
    horario: "Lun-Vie: 9am-6pm, Sáb: 10am-4pm",
    precio: "RD$500",
    calificacion: 4.5
  },
  {
    nombre: "Elena Rodríguez",
    imagen: "/placeholder.svg?height=100&width=100",
    descripcion: "Como innovadora en la industria, siempre estoy al día con los últimos estilos. Ya sea que quieras un nuevo look audaz o un cambio sutil, yo te lo puedo ofrecer.",
    horario: "Mar-Sáb: 10am-7pm",
    precio: "RD$600",
    calificacion: 5
  },
  {
    nombre: "Miguel Sánchez",
    imagen: "/placeholder.svg?height=100&width=100",
    descripcion: "Creo que un gran corte de pelo consiste en realzar tus rasgos naturales. Con mi enfoque personalizado, obtendrás un corte hecho a medida solo para ti.",
    horario: "Lun, Mié, Vie: 11am-8pm, Sáb: 9am-5pm",
    precio: "RD$450",
    calificacion: 4.8
  },
  {
    nombre: "Sara Martínez",
    imagen: "/placeholder.svg?height=100&width=100",
    descripcion: "Especializada en cortes tanto para hombres como para mujeres, aporto un toque creativo a cada cliente. Trabajemos juntos para encontrar el estilo perfecto que exprese tu personalidad.",
    horario: "Mar-Sáb: 9am-6pm",
    precio: "RD$550",
    calificacion: 4.7
  }
]

function CalificacionEstrellas({ calificacion }: { calificacion: number }) {
  return (
    <div className="flex items-center">
      {[1, 2, 3, 4, 5].map((estrella) => (
        <Star
          key={estrella}
          className={`w-4 h-4 ${
            estrella <= calificacion
              ? "text-yellow-400 fill-yellow-400"
              : "text-gray-300"
          }`}
        />
      ))}
      <span className="ml-2 text-sm text-gray-600">{calificacion.toFixed(1)}</span>
    </div>
  )
}

export default function PerfilesDeBarberos() {
  const manejarProgramarCita = (nombreBarbero: string) => {
    console.log(`Programando una cita con ${nombreBarbero}`)
    alert(`Programando una cita con ${nombreBarbero}. Esta función aún no está implementada.`)
  }

  return (
    <div className="container mx-auto py-12">
      <h1 className="text-3xl font-bold text-center mb-12">Nuestros Talentosos Barberos</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {barberos.map((barbero) => (
          <Card key={barbero.nombre} className="flex flex-col">
            <CardHeader>
              <div className="flex items-center space-x-4">
                <Avatar className="w-16 h-16">
                  <AvatarImage src={barbero.imagen} alt={barbero.nombre} />
                  <AvatarFallback>{barbero.nombre.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle>{barbero.nombre}</CardTitle>
                  <CalificacionEstrellas calificacion={barbero.calificacion} />
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-muted-foreground mb-4">{barbero.descripcion}</p>
              <div className="space-y-2">
                <p className="text-sm"><strong>Horario:</strong> {barbero.horario}</p>
                <p className="text-sm"><strong>Precio:</strong> {barbero.precio} por corte</p>
              </div>
            </CardContent>
            <CardFooter>
              <Button 
                className="w-full" 
                onClick={() => manejarProgramarCita(barbero.nombre)}
              >
                <Calendar className="w-4 h-4 mr-2" />
                Agendar Cita
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}