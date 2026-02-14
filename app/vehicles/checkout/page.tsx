'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { AppLayout } from '@/components/app-layout'
import { ProtectedRoute } from '@/components/protected-route'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { CameraCapture } from '@/components/camera-capture'
import { Camera, ArrowLeft, Check } from 'lucide-react'
import { dataStore, getCheckedInVehicles, getVehicleCheckHistory } from '@/lib/data-store'
import type { Vehicle, CapturedPhoto, CheckInOut } from '@/lib/types'
import { Badge } from '@/components/ui/badge'
import { formatDate } from '@/lib/format'

const CHECKOUT_PHOTO_ANGLES = [
  { key: 'front', label: 'Front View', required: true },
  { key: 'back', label: 'Back View', required: true },
  { key: 'left', label: 'Left Side', required: true },
  { key: 'right', label: 'Right Side', required: true },
] as const

export default function CheckOutPage() {
  const router = useRouter()
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [selectedVehicleId, setSelectedVehicleId] = useState('')
  const [lastCheckIn, setLastCheckIn] = useState<CheckInOut | null>(null)
  const [currentPhotoType, setCurrentPhotoType] = useState('')
  const [isCameraOpen, setIsCameraOpen] = useState(false)
  const [formData, setFormData] = useState({
    odometer: '',
    fuelLevel: '100',
    notes: '',
    photos: {} as Record<string, string>,
  })

  useEffect(() => {
    setVehicles(getCheckedInVehicles('facility-1'))
  }, [])

  useEffect(() => {
    if (selectedVehicleId) {
      const history = getVehicleCheckHistory(selectedVehicleId)
      const lastCheckInRecord = history.filter(h => h.type === 'check_in').sort((a, b) => 
        b.timestamp.getTime() - a.timestamp.getTime()
      )[0]
      setLastCheckIn(lastCheckInRecord || null)
    }
  }, [selectedVehicleId])

  const selectedVehicle = vehicles.find(v => v.id === selectedVehicleId)

  const handlePhotoCapture = (photo: CapturedPhoto) => {
    setFormData(prev => ({
      ...prev,
      photos: {
        ...prev.photos,
        [currentPhotoType]: photo.dataUrl,
      },
    }))
    setIsCameraOpen(false)
  }

  const openCameraFor = (photoType: string) => {
    setCurrentPhotoType(photoType)
    setIsCameraOpen(true)
  }

  const requiredPhotosComplete = CHECKOUT_PHOTO_ANGLES.every(angle => 
    formData.photos[angle.key]
  )

  const handleSubmit = () => {
    if (!selectedVehicle) return

    const checkOut: CheckInOut = {
      id: `checkout-${Date.now()}`,
      vehicleId: selectedVehicle.id,
      memberId: selectedVehicle.memberId,
      facilityId: selectedVehicle.facilityId,
      staffId: 'staff-1',
      type: 'check_out',
      timestamp: new Date(),
      photos: formData.photos,
      odometer: formData.odometer ? parseInt(formData.odometer) : undefined,
      fuelLevel: parseInt(formData.fuelLevel),
      notes: formData.notes || undefined,
      createdAt: new Date(),
    }

    dataStore.checkInOuts.push(checkOut)
    
    // Update vehicle status
    const vehicleIndex = dataStore.vehicles.findIndex(v => v.id === selectedVehicle.id)
    if (vehicleIndex !== -1) {
      dataStore.vehicles[vehicleIndex].status = 'checked_out'
      dataStore.vehicles[vehicleIndex].updatedAt = new Date()
    }

    router.push('/fleet')
  }

  return (
    <ProtectedRoute>
      <AppLayout>
        <div className="flex flex-col gap-6 p-6 lg:p-8 max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => router.back()}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex-1">
              <h1 className="text-3xl font-bold tracking-tight">Vehicle Check-Out</h1>
              <p className="text-muted-foreground">Document vehicle condition before departure</p>
            </div>
          </div>

          {/* Vehicle Selection */}
          <Card>
            <CardHeader>
              <CardTitle>Select Vehicle</CardTitle>
              <CardDescription>Choose the vehicle to check out</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="vehicle">Vehicle *</Label>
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
                    <Badge>{selectedVehicle.status}</Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <div>License Plate: {selectedVehicle.licensePlate}</div>
                    <div>Color: {selectedVehicle.color}</div>
                  </div>
                  {lastCheckIn && (
                    <div className="pt-2 mt-2 border-t">
                      <div className="text-sm font-medium mb-1">Last Check-In:</div>
                      <div className="text-sm text-muted-foreground">
                        <div>{formatDate(lastCheckIn.timestamp)}</div>
                        {lastCheckIn.odometer && <div>Odometer: {lastCheckIn.odometer} mi</div>}
                        {lastCheckIn.fuelLevel && <div>Fuel: {lastCheckIn.fuelLevel}%</div>}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Check-out Photos */}
          {selectedVehicle && (
            <>
              <Card>
                <CardHeader>
                  <CardTitle>Vehicle Condition Photos</CardTitle>
                  <CardDescription>Capture all 4 angles of the vehicle before departure</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    {CHECKOUT_PHOTO_ANGLES.map((angle) => (
                      <div
                        key={angle.key}
                        className={`border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center gap-3 transition-colors ${
                          formData.photos[angle.key] ? 'border-primary bg-primary/5' : 'border-muted-foreground/25'
                        }`}
                      >
                        {formData.photos[angle.key] ? (
                          <>
                            <img
                              src={formData.photos[angle.key]}
                              alt={angle.label}
                              className="w-full h-40 object-cover rounded-lg"
                            />
                            <div className="flex items-center gap-2 text-sm text-primary font-medium">
                              <Check className="h-4 w-4" />
                              {angle.label}
                            </div>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => openCameraFor(angle.key)}
                            >
                              <Camera className="h-4 w-4 mr-2" />
                              Retake
                            </Button>
                          </>
                        ) : (
                          <>
                            <Camera className="h-12 w-12 text-muted-foreground" />
                            <div className="text-lg font-medium">{angle.label}</div>
                            {angle.required && (
                              <Badge variant="destructive">Required</Badge>
                            )}
                            <Button onClick={() => openCameraFor(angle.key)}>
                              <Camera className="h-4 w-4 mr-2" />
                              Take Photo
                            </Button>
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Additional Information */}
              <Card>
                <CardHeader>
                  <CardTitle>Additional Information</CardTitle>
                  <CardDescription>Record vehicle details</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="odometer">Odometer Reading</Label>
                      <Input
                        id="odometer"
                        type="number"
                        value={formData.odometer}
                        onChange={(e) => setFormData(prev => ({ ...prev, odometer: e.target.value }))}
                        placeholder="12450"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="fuelLevel">Fuel Level (%)</Label>
                      <Select value={formData.fuelLevel} onValueChange={(value) => setFormData(prev => ({ ...prev, fuelLevel: value }))}>
                        <SelectTrigger id="fuelLevel">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="100">100% - Full</SelectItem>
                          <SelectItem value="75">75%</SelectItem>
                          <SelectItem value="50">50% - Half</SelectItem>
                          <SelectItem value="25">25%</SelectItem>
                          <SelectItem value="0">0% - Empty</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="notes">Notes (Optional)</Label>
                    <Textarea
                      id="notes"
                      value={formData.notes}
                      onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                      placeholder="Any observations about the vehicle condition..."
                      rows={4}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Actions */}
              <div className="flex justify-between gap-3">
                <Button variant="outline" onClick={() => router.back()}>
                  Cancel
                </Button>
                <Button
                  onClick={handleSubmit}
                  disabled={!requiredPhotosComplete}
                  size="lg"
                >
                  <Check className="h-5 w-5 mr-2" />
                  Complete Check-Out
                </Button>
              </div>
            </>
          )}

          {/* Camera Modal */}
          <CameraCapture
            isOpen={isCameraOpen}
            onClose={() => setIsCameraOpen(false)}
            onCapture={handlePhotoCapture}
            title={`Capture ${currentPhotoType} view`}
          />
        </div>
      </AppLayout>
    </ProtectedRoute>
  )
}
