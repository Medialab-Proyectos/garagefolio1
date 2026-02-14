'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { AppLayout } from '@/components/app-layout'
import { ProtectedRoute } from '@/components/protected-route'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { CameraCapture } from '@/components/camera-capture'
import { CarDiagram } from '@/components/car-diagram'
import { Camera, ArrowLeft, Plus, Trash2 } from 'lucide-react'
import { dataStore, getVehiclesByFacility, getVehicleDamages } from '@/lib/data-store'
import type { Vehicle, Damage, CapturedPhoto, DamageType } from '@/lib/types'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

type DamageSeverity = 'minor' | 'moderate' | 'severe'
type CarView = 'top' | 'front' | 'back' | 'left' | 'right'

export default function DamageTrackingPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const vehicleIdParam = searchParams.get('vehicleId')

  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [selectedVehicleId, setSelectedVehicleId] = useState(vehicleIdParam || '')
  const [damages, setDamages] = useState<Damage[]>([])
  const [currentView, setCurrentView] = useState<CarView>('front')
  const [isAddDamageOpen, setIsAddDamageOpen] = useState(false)
  const [isCameraOpen, setIsCameraOpen] = useState(false)
  const [newDamage, setNewDamage] = useState({
    type: 'scratch' as DamageType,
    severity: 'minor' as DamageSeverity,
    description: '',
    photo: '',
    location: { area: '', x: 0, y: 0 },
  })

  useEffect(() => {
    setVehicles(getVehiclesByFacility('facility-1'))
  }, [])

  useEffect(() => {
    if (selectedVehicleId) {
      setDamages(getVehicleDamages(selectedVehicleId))
    }
  }, [selectedVehicleId])

  const selectedVehicle = vehicles.find(v => v.id === selectedVehicleId)

  const handleAddDamageClick = (x: number, y: number, area: string) => {
    setNewDamage(prev => ({
      ...prev,
      location: { area, x, y },
    }))
    setIsAddDamageOpen(true)
  }

  const handlePhotoCapture = (photo: CapturedPhoto) => {
    setNewDamage(prev => ({ ...prev, photo: photo.dataUrl }))
    setIsCameraOpen(false)
  }

  const handleSubmitDamage = () => {
    if (!selectedVehicleId) return

    const damage: Damage = {
      id: `damage-${Date.now()}`,
      vehicleId: selectedVehicleId,
      type: newDamage.type,
      severity: newDamage.severity,
      location: newDamage.location,
      description: newDamage.description,
      photo: newDamage.photo || undefined,
      reportedBy: 'staff-1',
      reportedAt: new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    dataStore.damages.push(damage)
    setDamages([...dataStore.damages.filter(d => d.vehicleId === selectedVehicleId)])
    setIsAddDamageOpen(false)
    
    // Reset form
    setNewDamage({
      type: 'scratch',
      severity: 'minor',
      description: '',
      photo: '',
      location: { area: '', x: 0, y: 0 },
    })
  }

  return (
    <ProtectedRoute>
      <AppLayout>
        <div className="flex flex-col gap-6 p-6 lg:p-8 max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => router.back()}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex-1">
              <h1 className="text-3xl font-bold tracking-tight">Damage Tracking</h1>
              <p className="text-muted-foreground">Document and track vehicle damages</p>
            </div>
          </div>

          {/* Vehicle Selection */}
          <Card>
            <CardHeader>
              <CardTitle>Select Vehicle</CardTitle>
              <CardDescription>Choose a vehicle to view or report damages</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="vehicle">Vehicle</Label>
                <Select value={selectedVehicleId} onValueChange={setSelectedVehicleId}>
                  <SelectTrigger id="vehicle">
                    <SelectValue placeholder="Choose a vehicle" />
                  </SelectTrigger>
                  <SelectContent>
                    {vehicles.map((vehicle) => (
                      <SelectItem key={vehicle.id} value={vehicle.id}>
                        {vehicle.brand} {vehicle.model} - {vehicle.licensePlate}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {selectedVehicle && (
                <div className="p-4 bg-muted rounded-lg space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">
                      {selectedVehicle.brand} {selectedVehicle.model} ({selectedVehicle.year})
                    </span>
                    <Badge>{damages.length} damage(s) reported</Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <div>License Plate: {selectedVehicle.licensePlate}</div>
                    <div>Color: {selectedVehicle.color}</div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Damage Visualization */}
          {selectedVehicle && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Vehicle Damage Map</CardTitle>
                    <CardDescription>Click on the diagram to report a damage</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Tabs value={currentView} onValueChange={(v) => setCurrentView(v as CarView)}>
                  <TabsList className="grid w-full grid-cols-5">
                    <TabsTrigger value="front">Front</TabsTrigger>
                    <TabsTrigger value="back">Back</TabsTrigger>
                    <TabsTrigger value="left">Left</TabsTrigger>
                    <TabsTrigger value="right">Right</TabsTrigger>
                    <TabsTrigger value="top">Top</TabsTrigger>
                  </TabsList>

                  {(['front', 'back', 'left', 'right', 'top'] as CarView[]).map((view) => (
                    <TabsContent key={view} value={view} className="mt-6">
                      <CarDiagram
                        damages={damages}
                        onAddDamage={(x, y, area) => handleAddDamageClick(x, y, view)}
                        interactive={true}
                        view={view}
                      />
                    </TabsContent>
                  ))}
                </Tabs>
              </CardContent>
            </Card>
          )}

          {/* Damage List */}
          {selectedVehicle && damages.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Damage History</CardTitle>
                <CardDescription>All reported damages for this vehicle</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {damages.map((damage) => (
                    <div
                      key={damage.id}
                      className="flex gap-4 p-4 border rounded-lg"
                    >
                      {damage.photo && (
                        <img
                          src={damage.photo}
                          alt="Damage"
                          className="w-24 h-24 object-cover rounded"
                        />
                      )}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant={
                            damage.severity === 'minor' ? 'secondary' :
                            damage.severity === 'moderate' ? 'default' :
                            'destructive'
                          }>
                            {damage.severity}
                          </Badge>
                          <Badge variant="outline">{damage.type}</Badge>
                          <span className="text-sm text-muted-foreground">
                            {damage.location.area} side
                          </span>
                        </div>
                        <p className="text-sm mb-1">{damage.description}</p>
                        <p className="text-xs text-muted-foreground">
                          Reported: {damage.reportedAt.toLocaleDateString()}
                        </p>
                      </div>
                      <Button variant="ghost" size="icon">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Add Damage Dialog */}
          <Dialog open={isAddDamageOpen} onOpenChange={setIsAddDamageOpen}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Report Damage</DialogTitle>
                <DialogDescription>
                  Document the damage details and capture a photo
                </DialogDescription>
              </DialogHeader>

              <div className="grid gap-6">
                {/* Damage Photo */}
                <div className="flex flex-col items-center gap-3">
                  {newDamage.photo ? (
                    <img
                      src={newDamage.photo}
                      alt="Damage"
                      className="w-full h-48 object-cover rounded-lg border-2 border-primary"
                    />
                  ) : (
                    <div className="w-full h-48 bg-muted rounded-lg flex items-center justify-center">
                      <Camera className="h-12 w-12 text-muted-foreground" />
                    </div>
                  )}
                  <Button onClick={() => setIsCameraOpen(true)} variant="outline">
                    <Camera className="h-4 w-4 mr-2" />
                    {newDamage.photo ? 'Retake Photo' : 'Take Photo'}
                  </Button>
                </div>

                {/* Damage Details */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="type">Damage Type *</Label>
                    <Select
                      value={newDamage.type}
                      onValueChange={(value) => setNewDamage(prev => ({ ...prev, type: value as DamageType }))}
                    >
                      <SelectTrigger id="type">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="scratch">Scratch</SelectItem>
                        <SelectItem value="dent">Dent</SelectItem>
                        <SelectItem value="broken">Broken</SelectItem>
                        <SelectItem value="missing">Missing Part</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="severity">Severity *</Label>
                    <Select
                      value={newDamage.severity}
                      onValueChange={(value) => setNewDamage(prev => ({ ...prev, severity: value as DamageSeverity }))}
                    >
                      <SelectTrigger id="severity">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="minor">Minor</SelectItem>
                        <SelectItem value="moderate">Moderate</SelectItem>
                        <SelectItem value="severe">Severe</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    value={newDamage.description}
                    onChange={(e) => setNewDamage(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Describe the damage in detail..."
                    rows={4}
                  />
                </div>

                <div className="flex justify-end gap-3">
                  <Button variant="outline" onClick={() => setIsAddDamageOpen(false)}>
                    Cancel
                  </Button>
                  <Button
                    onClick={handleSubmitDamage}
                    disabled={!newDamage.description || !newDamage.photo}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Report Damage
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* Camera Modal */}
          <CameraCapture
            isOpen={isCameraOpen}
            onClose={() => setIsCameraOpen(false)}
            onCapture={handlePhotoCapture}
            title="Capture Damage Photo"
          />
        </div>
      </AppLayout>
    </ProtectedRoute>
  )
}
