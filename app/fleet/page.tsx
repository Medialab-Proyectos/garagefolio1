'use client'

import { useState } from 'react'
import { AppLayout } from '@/components/app-layout'
import { ProtectedRoute } from '@/components/protected-route'
import { formatNumber, formatDate } from '@/lib/format'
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
  Car,
  Plus,
  Search,
  Filter,
  Download,
  Calendar,
  Fuel,
  Gauge,
  AlertCircle,
  CheckCircle,
  Clock,
} from 'lucide-react'

// Mock data
const vehicles = [
  {
    id: 'FLT-2041',
    make: 'Ford',
    model: 'F-150',
    year: 2023,
    vin: '1FTFW1E84NFA12345',
    status: 'active',
    mileage: 12450,
    fuelType: 'Gasoline',
    lastService: '2026-01-15',
    nextService: '2026-04-15',
    department: 'Operations',
    driver: 'John Smith',
  },
  {
    id: 'FLT-2038',
    make: 'Chevrolet',
    model: 'Silverado',
    year: 2022,
    vin: '1GCUYDED4MZ234567',
    status: 'maintenance',
    mileage: 28900,
    fuelType: 'Diesel',
    lastService: '2026-02-01',
    nextService: '2026-05-01',
    department: 'Delivery',
    driver: 'Sarah Johnson',
  },
  {
    id: 'FLT-2019',
    make: 'Toyota',
    model: 'Camry',
    year: 2021,
    vin: '4T1B11HK5MU345678',
    status: 'active',
    mileage: 45200,
    fuelType: 'Hybrid',
    lastService: '2026-01-20',
    nextService: '2026-04-20',
    department: 'Sales',
    driver: 'Mike Wilson',
  },
  {
    id: 'FLT-2007',
    make: 'Honda',
    model: 'Accord',
    year: 2020,
    vin: '1HGCV1F31LA456789',
    status: 'inactive',
    mileage: 67800,
    fuelType: 'Gasoline',
    lastService: '2025-12-10',
    nextService: '2026-03-10',
    department: 'Administration',
    driver: 'Unassigned',
  },
  {
    id: 'FLT-2055',
    make: 'Ram',
    model: '1500',
    year: 2024,
    vin: '1C6SRFFT1PN567890',
    status: 'active',
    mileage: 5600,
    fuelType: 'Gasoline',
    lastService: '2026-01-25',
    nextService: '2026-04-25',
    department: 'Operations',
    driver: 'Tom Anderson',
  },
]

export default function FleetPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [isAddVehicleOpen, setIsAddVehicleOpen] = useState(false)

  const filteredVehicles = vehicles.filter((vehicle) => {
    const matchesSearch =
      vehicle.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle.make.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle.driver.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus = statusFilter === 'all' || vehicle.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const stats = {
    total: vehicles.length,
    active: vehicles.filter((v) => v.status === 'active').length,
    maintenance: vehicles.filter((v) => v.status === 'maintenance').length,
    inactive: vehicles.filter((v) => v.status === 'inactive').length,
  }

  return (
    <ProtectedRoute>
      <AppLayout>
        <div className="flex flex-col gap-6 p-6 lg:p-8">
        {/* Page Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Fleet Management</h1>
            <p className="text-muted-foreground">Manage and monitor your vehicle fleet</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Dialog open={isAddVehicleOpen} onOpenChange={setIsAddVehicleOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Vehicle
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Add New Vehicle</DialogTitle>
                  <DialogDescription>Enter vehicle details to add to your fleet</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="make">Make</Label>
                      <Input id="make" placeholder="Ford" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="model">Model</Label>
                      <Input id="model" placeholder="F-150" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="year">Year</Label>
                      <Input id="year" type="number" placeholder="2024" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="vin">VIN</Label>
                      <Input id="vin" placeholder="1FTFW1E84NFA12345" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="mileage">Current Mileage</Label>
                      <Input id="mileage" type="number" placeholder="0" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="fuel">Fuel Type</Label>
                      <Select>
                        <SelectTrigger id="fuel">
                          <SelectValue placeholder="Select fuel type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="gasoline">Gasoline</SelectItem>
                          <SelectItem value="diesel">Diesel</SelectItem>
                          <SelectItem value="hybrid">Hybrid</SelectItem>
                          <SelectItem value="electric">Electric</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="department">Department</Label>
                    <Select>
                      <SelectTrigger id="department">
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="operations">Operations</SelectItem>
                        <SelectItem value="delivery">Delivery</SelectItem>
                        <SelectItem value="sales">Sales</SelectItem>
                        <SelectItem value="administration">Administration</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="notes">Notes</Label>
                    <Textarea id="notes" placeholder="Additional vehicle information..." />
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsAddVehicleOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setIsAddVehicleOpen(false)}>Add Vehicle</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Fleet Statistics */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Vehicles
              </CardTitle>
              <Car className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stats.total}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active</CardTitle>
              <CheckCircle className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stats.active}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                In Maintenance
              </CardTitle>
              <Clock className="h-4 w-4 text-chart-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stats.maintenance}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Inactive</CardTitle>
              <AlertCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stats.inactive}</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Table */}
        <Card>
          <CardHeader>
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <CardTitle>Vehicle Fleet</CardTitle>
                <CardDescription>
                  {filteredVehicles.length} of {vehicles.length} vehicles
                </CardDescription>
              </div>
              <div className="flex flex-col gap-2 md:flex-row md:items-center">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search vehicles..."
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
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="maintenance">Maintenance</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Vehicle ID</TableHead>
                  <TableHead>Vehicle</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Mileage</TableHead>
                  <TableHead>Fuel Type</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Driver</TableHead>
                  <TableHead>Next Service</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredVehicles.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={9} className="text-center text-muted-foreground">
                      No vehicles found
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredVehicles.map((vehicle) => (
                    <TableRow key={vehicle.id}>
                      <TableCell className="font-medium">{vehicle.id}</TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-medium">
                            {vehicle.year} {vehicle.make} {vehicle.model}
                          </span>
                          <span className="text-xs text-muted-foreground">{vehicle.vin}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            vehicle.status === 'active'
                              ? 'default'
                              : vehicle.status === 'maintenance'
                                ? 'secondary'
                                : 'outline'
                          }
                        >
                          {vehicle.status.charAt(0).toUpperCase() + vehicle.status.slice(1)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Gauge className="h-3 w-3 text-muted-foreground" />
                          {formatNumber(vehicle.mileage)} mi
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Fuel className="h-3 w-3 text-muted-foreground" />
                          {vehicle.fuelType}
                        </div>
                      </TableCell>
                      <TableCell>{vehicle.department}</TableCell>
                      <TableCell>{vehicle.driver}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm">
                          <Calendar className="h-3 w-3 text-muted-foreground" />
                          {formatDate(vehicle.nextService)}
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
          </CardContent>
        </Card>
        </div>
      </AppLayout>
    </ProtectedRoute>
  )
}
