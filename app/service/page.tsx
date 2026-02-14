'use client'

import { useState } from 'react'
import { AppLayout } from '@/components/app-layout'
import { ProtectedRoute } from '@/components/protected-route'
import { formatDate } from '@/lib/format'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Wrench,
  Plus,
  Search,
  Filter,
  Clock,
  DollarSign,
  CheckCircle,
  AlertCircle,
  User,
  Calendar,
} from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

// Mock data
const serviceRequests = [
  {
    id: 'SR-1247',
    vehicleId: 'FLT-2041',
    vehicle: '2023 Ford F-150',
    serviceType: 'Preventive Maintenance',
    description: 'Oil change and tire rotation',
    status: 'in-progress',
    priority: 'medium',
    assignedTo: 'Mike Johnson',
    createdDate: '2026-02-13',
    scheduledDate: '2026-02-14',
    estimatedCost: 150,
    actualCost: null,
  },
  {
    id: 'SR-1246',
    vehicleId: 'FLT-2038',
    vehicle: '2022 Chevrolet Silverado',
    serviceType: 'Inspection',
    description: 'Brake system inspection and pad replacement',
    status: 'pending',
    priority: 'high',
    assignedTo: 'Unassigned',
    createdDate: '2026-02-12',
    scheduledDate: '2026-02-15',
    estimatedCost: 450,
    actualCost: null,
  },
  {
    id: 'SR-1245',
    vehicleId: 'FLT-2019',
    vehicle: '2021 Toyota Camry',
    serviceType: 'Repair',
    description: 'Engine diagnostic - check engine light',
    status: 'completed',
    priority: 'high',
    assignedTo: 'Sarah Williams',
    createdDate: '2026-02-11',
    scheduledDate: '2026-02-12',
    estimatedCost: 200,
    actualCost: 185,
  },
  {
    id: 'SR-1244',
    vehicleId: 'FLT-2007',
    vehicle: '2020 Honda Accord',
    serviceType: 'Preventive Maintenance',
    description: 'Transmission fluid service',
    status: 'in-progress',
    priority: 'low',
    assignedTo: 'Mike Johnson',
    createdDate: '2026-02-10',
    scheduledDate: '2026-02-14',
    estimatedCost: 120,
    actualCost: null,
  },
  {
    id: 'SR-1243',
    vehicleId: 'FLT-2055',
    vehicle: '2024 Ram 1500',
    serviceType: 'Inspection',
    description: 'Annual state inspection',
    status: 'scheduled',
    priority: 'medium',
    assignedTo: 'Tom Davis',
    createdDate: '2026-02-09',
    scheduledDate: '2026-02-18',
    estimatedCost: 75,
    actualCost: null,
  },
]

export default function ServicePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [isCreateRequestOpen, setIsCreateRequestOpen] = useState(false)

  const filteredRequests = serviceRequests.filter((request) => {
    const matchesSearch =
      request.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.vehicle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.description.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus = statusFilter === 'all' || request.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const stats = {
    total: serviceRequests.length,
    pending: serviceRequests.filter((r) => r.status === 'pending').length,
    inProgress: serviceRequests.filter((r) => r.status === 'in-progress').length,
    completed: serviceRequests.filter((r) => r.status === 'completed').length,
  }

  return (
    <ProtectedRoute>
      <AppLayout>
        <div className="flex flex-col gap-6 p-6 lg:p-8">
        {/* Page Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              Service Management
            </h1>
            <p className="text-muted-foreground">
              Track and manage vehicle maintenance and repairs
            </p>
          </div>
          <Dialog open={isCreateRequestOpen} onOpenChange={setIsCreateRequestOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Create Service Request
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Create Service Request</DialogTitle>
                <DialogDescription>Schedule maintenance or repair for a vehicle</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="vehicle">Vehicle</Label>
                  <Select>
                    <SelectTrigger id="vehicle">
                      <SelectValue placeholder="Select vehicle" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="FLT-2041">FLT-2041 - 2023 Ford F-150</SelectItem>
                      <SelectItem value="FLT-2038">
                        FLT-2038 - 2022 Chevrolet Silverado
                      </SelectItem>
                      <SelectItem value="FLT-2019">FLT-2019 - 2021 Toyota Camry</SelectItem>
                      <SelectItem value="FLT-2007">FLT-2007 - 2020 Honda Accord</SelectItem>
                      <SelectItem value="FLT-2055">FLT-2055 - 2024 Ram 1500</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="service-type">Service Type</Label>
                  <Select>
                    <SelectTrigger id="service-type">
                      <SelectValue placeholder="Select service type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="preventive">Preventive Maintenance</SelectItem>
                      <SelectItem value="repair">Repair</SelectItem>
                      <SelectItem value="inspection">Inspection</SelectItem>
                      <SelectItem value="tire">Tire Service</SelectItem>
                      <SelectItem value="body">Body Work</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="priority">Priority</Label>
                    <Select>
                      <SelectTrigger id="priority">
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="scheduled-date">Scheduled Date</Label>
                    <Input id="scheduled-date" type="date" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="assign">Assign To</Label>
                  <Select>
                    <SelectTrigger id="assign">
                      <SelectValue placeholder="Select technician" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="unassigned">Unassigned</SelectItem>
                      <SelectItem value="mike">Mike Johnson</SelectItem>
                      <SelectItem value="sarah">Sarah Williams</SelectItem>
                      <SelectItem value="tom">Tom Davis</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="estimated-cost">Estimated Cost ($)</Label>
                  <Input id="estimated-cost" type="number" placeholder="0.00" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe the service needed..."
                    rows={4}
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsCreateRequestOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setIsCreateRequestOpen(false)}>Create Request</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Service Statistics */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Requests
              </CardTitle>
              <Wrench className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stats.total}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
              <AlertCircle className="h-4 w-4 text-chart-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stats.pending}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                In Progress
              </CardTitle>
              <Clock className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stats.inProgress}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Completed
              </CardTitle>
              <CheckCircle className="h-4 w-4 text-chart-2" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stats.completed}</div>
            </CardContent>
          </Card>
        </div>

        {/* Service Requests Table */}
        <Card>
          <CardHeader>
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <CardTitle>Service Requests</CardTitle>
                <CardDescription>
                  {filteredRequests.length} of {serviceRequests.length} requests
                </CardDescription>
              </div>
              <div className="flex flex-col gap-2 md:flex-row md:items-center">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search requests..."
                    className="pl-10 md:w-[300px]"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full md:w-[150px]">
                    <Filter className="mr-2 h-4 w-4" />
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="scheduled">Scheduled</SelectItem>
                    <SelectItem value="in-progress">In Progress</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="all" className="w-full">
              <TabsList className="mb-4">
                <TabsTrigger value="all">All Requests</TabsTrigger>
                <TabsTrigger value="active">Active</TabsTrigger>
                <TabsTrigger value="completed">Completed</TabsTrigger>
              </TabsList>
              <TabsContent value="all" className="mt-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Request ID</TableHead>
                      <TableHead>Vehicle</TableHead>
                      <TableHead>Service Type</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Assigned To</TableHead>
                      <TableHead>Scheduled</TableHead>
                      <TableHead>Cost</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredRequests.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={10} className="text-center text-muted-foreground">
                          No service requests found
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredRequests.map((request) => (
                        <TableRow key={request.id}>
                          <TableCell className="font-medium">{request.id}</TableCell>
                          <TableCell>
                            <div className="flex flex-col">
                              <span className="font-medium">{request.vehicleId}</span>
                              <span className="text-xs text-muted-foreground">
                                {request.vehicle}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>{request.serviceType}</TableCell>
                          <TableCell className="max-w-[200px] truncate">
                            {request.description}
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                request.status === 'completed'
                                  ? 'default'
                                  : request.status === 'in-progress'
                                    ? 'secondary'
                                    : 'outline'
                              }
                            >
                              {request.status
                                .split('-')
                                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                                .join(' ')}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                request.priority === 'high'
                                  ? 'destructive'
                                  : request.priority === 'medium'
                                    ? 'default'
                                    : 'secondary'
                              }
                            >
                              {request.priority.charAt(0).toUpperCase() + request.priority.slice(1)}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <User className="h-3 w-3 text-muted-foreground" />
                              {request.assignedTo}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1 text-sm">
                              <Calendar className="h-3 w-3 text-muted-foreground" />
                              {formatDate(request.scheduledDate)}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <DollarSign className="h-3 w-3 text-muted-foreground" />
                              {request.actualCost || request.estimatedCost}
                            </div>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="sm">
                              View
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </TabsContent>
              <TabsContent value="active" className="mt-0">
                <div className="text-center py-8 text-muted-foreground">
                  Active requests view - filter for pending, scheduled, and in-progress requests
                </div>
              </TabsContent>
              <TabsContent value="completed" className="mt-0">
                <div className="text-center py-8 text-muted-foreground">
                  Completed requests view - historical service records
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
        </div>
      </AppLayout>
    </ProtectedRoute>
  )
}
