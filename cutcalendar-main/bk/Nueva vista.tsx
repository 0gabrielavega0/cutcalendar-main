import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

// Tipo para las solicitudes de citas
type AppointmentRequest = {
  id: number
  clientName: string
  requestDateTime: Date
  appointmentDateTime: Date
  status: 'pending' | 'accepted' | 'rejected'
}

// Datos de ejemplo
const initialRequests: AppointmentRequest[] = [
  {
    id: 1,
    clientName: "Juan Pérez",
    requestDateTime: new Date('2023-06-10T09:00:00'),
    appointmentDateTime: new Date('2023-06-15T14:00:00'),
    status: 'pending'
  },
  {
    id: 2,
    clientName: "María García",
    requestDateTime: new Date('2023-06-11T10:30:00'),
    appointmentDateTime: new Date('2023-06-16T11:00:00'),
    status: 'pending'
  },
  // Añade más solicitudes aquí...
]

export default function AppointmentRequests() {
  const [requests, setRequests] = useState<AppointmentRequest[]>(initialRequests)
  const [autoAccept, setAutoAccept] = useState(false)
  const [sortColumn, setSortColumn] = useState<keyof AppointmentRequest | null>(null)
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc')

  const handleAccept = (id: number) => {
    setRequests(requests.map(req => 
      req.id === id ? { ...req, status: 'accepted' } : req
    ))
  }

  const handleReject = (id: number) => {
    setRequests(requests.map(req => 
      req.id === id ? { ...req, status: 'rejected' } : req
    ))
  }

  const handleAutoAcceptChange = (checked: boolean) => {
    setAutoAccept(checked)
    if (checked) {
      setRequests(requests.map(req => 
        req.status === 'pending' ? { ...req, status: 'accepted' } : req
      ))
    }
  }

  const handleSort = (column: keyof AppointmentRequest) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortColumn(column)
      setSortDirection('asc')
    }
  }

  const sortedRequests = [...requests].sort((a, b) => {
    if (!sortColumn) return 0
    if (a[sortColumn] < b[sortColumn]) return sortDirection === 'asc' ? -1 : 1
    if (a[sortColumn] > b[sortColumn]) return sortDirection === 'asc' ? 1 : -1
    return 0
  })

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center space-x-2">
          <Switch
            id="auto-accept"
            checked={autoAccept}
            onCheckedChange={handleAutoAcceptChange}
          />
          <label htmlFor="auto-accept">Aceptar automáticamente</label>
        </div>
        <h1 className="text-2xl font-bold">Solicitudes de Citas</h1>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="cursor-pointer" onClick={() => handleSort('clientName')}>
              Cliente
              {sortColumn === 'clientName' && (sortDirection === 'asc' ? <ChevronUp className="inline" /> : <ChevronDown className="inline" />)}
            </TableHead>
            <TableHead className="cursor-pointer" onClick={() => handleSort('requestDateTime')}>
              Fecha y Hora de Solicitud
              {sortColumn === 'requestDateTime' && (sortDirection === 'asc' ? <ChevronUp className="inline" /> : <ChevronDown className="inline" />)}
            </TableHead>
            <TableHead className="cursor-pointer" onClick={() => handleSort('appointmentDateTime')}>
              Fecha y Hora de Cita
              {sortColumn === 'appointmentDateTime' && (sortDirection === 'asc' ? <ChevronUp className="inline" /> : <ChevronDown className="inline" />)}
            </TableHead>
            <TableHead>Estado</TableHead>
            <TableHead>Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedRequests.map((request) => (
            <TableRow key={request.id}>
              <TableCell>{request.clientName}</TableCell>
              <TableCell>{request.requestDateTime.toLocaleString()}</TableCell>
              <TableCell>{request.appointmentDateTime.toLocaleString()}</TableCell>
              <TableCell>{request.status}</TableCell>
              <TableCell>
                {request.status === 'pending' && (
                  <>
                    <Button onClick={() => handleAccept(request.id)} className="mr-2">
                      Aceptar
                    </Button>
                    <Button onClick={() => handleReject(request.id)} variant="destructive">
                      Rechazar
                    </Button>
                  </>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}