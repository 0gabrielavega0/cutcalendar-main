"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"

interface User {
  id: number
  name: string
  email: string
  isBarber: boolean
}

export default function AdminView() {
  const [users, setUsers] = useState<User[]>([
    { id: 1, name: "Juan Pérez", email: "juan@example.com", isBarber: false },
    { id: 2, name: "María García", email: "maria@example.com", isBarber: true },
    { id: 3, name: "Carlos Rodríguez", email: "carlos@example.com", isBarber: false },
  ])

  const [searchTerm, setSearchTerm] = useState("")

  const handleToggleBarber = (userId: number) => {
    setUsers(users.map(user => 
      user.id === userId ? { ...user, isBarber: !user.isBarber } : user
    ))
  }

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-2xl font-bold mb-5">Administración de Usuarios</h1>
      <Input
        type="text"
        placeholder="Buscar usuarios..."
        className="mb-4"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nombre</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Permiso de Barbero</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsers.map((user) => (
              <TableRow key={user.id}>
                <TableCell>{user.name}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>
                  <Switch
                    checked={user.isBarber}
                    onCheckedChange={() => handleToggleBarber(user.id)}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}