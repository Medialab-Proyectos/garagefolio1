'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { AppLayout } from '@/components/app-layout'
import { ProtectedRoute } from '@/components/protected-route'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { CameraCapture } from '@/components/camera-capture'
import { Camera, Car, ArrowLeft, Check, Image as ImageIcon } from 'lucide-react'
import { dataStore, getMembersByFacility } from '@/lib/data-store'
import type { Member, CapturedPhoto, Vehicle } from '@/lib/types'

const VEHICLE_PHOTO_ANGLES = [
  { key: 'front', label: 'Front View', icon: '🚗' },
  { key: 'back', label: 'Back View', icon: '🚙' },
  { key: 'left', label: 'Left Side', icon: '🚐' },
  { key: 'right', label: 'Right Side', icon: '🚕' },
] as const

const DOCUMENT_PHOTOS = [
  { key: 'registration', label: 'Registration Document', icon: '📄' },
  { key: 'insurance', label: 'Insurance Document', icon: '📋' },
] as const

export default function VehicleRegisterPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [members, setMembers] = useState<Member[]>([])
  const [isCameraOpen, setIsCameraOpen] = useState(false)
  const [currentPhotoType, setCurrentPhotoType] = useState<string>('')
  const [formData, setFormData] = useState({
    memberId: '',
    brand: '',
    model: '',
    year: new Date().getFullYear(),
    color: '',
    licensePlate: '',
    vin: '',
    registrationExpiry: '',
    insuranceExpiry: '',
    photos: {} as Record<string, string>,
  })

  useEffect(() => {
    setMembers(getMembersByFacility('facility-1'))
  }, [])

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

  const vehiclePhotosComplete = VEHICLE_PHOTO_ANGLES.every(angle => 
    formData.photos[angle.key]
  )

  const handleSubmit = () => {
    const member = members.find(m => m.id === formData.memberId)
    if (!member) return

    const newVehicle: Vehicle = {
      id: `vehicle-${Date.now()}`,
      memberId: formData.memberId,
      facilityId: 'facility-1',
      brand: formData.brand,
      model: formData.model,
      year: formData.year,
      color: formData.color,
      licensePlate: formData.licensePlate,
      vin: formData.vin || undefined,
      status: 'registered',
      registrationExpiry: formData.registrationExpiry ? new Date(formData.registrationExpiry) : undefined,
      insuranceExpiry: formData.insuranceExpiry ? new Date(formData.insuranceExpiry) : undefined,
      photos: formData.photos,
      registeredAt: new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    dataStore.vehicles.push(newVehicle)
    router.push('/fleet')
  }

  const selectedMember = members.find(m => m.id === formData.memberId)

  return (
    <ProtectedRoute>
      <AppLayout>
        <div className="flex flex-col gap-6 p-6 lg:p-8 max-w-5xl mx-auto">
          {/* Header */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => router.back()}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex-1">
              <h1 className="text-3xl font-bold tracking-tight">Register Vehicle</h1>
              <p className="text-muted-foreground">Step {currentStep} of 3: {
                currentStep === 1 ? 'Select Member & Vehicle Info' :
                currentStep === 2 ? 'Capture Vehicle Photos' :
                'Upload Documents'
              }</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="flex gap-2">
            {[1, 2, 3].map((step) => (
              <div
                key={step}
                className={`h-2 flex-1 rounded-full transition-colors ${
                  step <= currentStep ? 'bg-primary' : 'bg-muted'
                }`}
              />
            ))}
          </div>

          {/* Step 1: Basic Information */}
          {currentStep === 1 && (
            <Card>
              <CardHeader>
                <CardTitle>Vehicle Information</CardTitle>
                <CardDescription>Provide basic vehicle details</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                {/* Member Selection */}
                <div className="grid gap-2">
                  <Label htmlFor="member">Select Member *</Label>
                  <Select value={formData.memberId} onValueChange={(value) => setFormData(prev => ({ ...prev, memberId: value }))}>
                    <SelectTrigger id="member">
                      <SelectValue placeholder="Choose a member" />
                    </SelectTrigger>
                    <SelectContent>
                      {members.map((member) => (
                        <SelectItem key={member.id} value={member.id}>
                          {member.name} ({member.memberNumber})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {selectedMember && (
                    <div className="text-sm text-muted-foreground mt-2 p-3 bg-muted rounded-lg">
                      <div>Email: {selectedMember.email}</div>
                      <div>Phone: {selectedMember.phone}</div>
                    </div>
                  )}
                </div>

                {/* Vehicle Details */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="brand">Brand *</Label>
                    <Input
                      id="brand"
                      value={formData.brand}
                      onChange={(e) => setFormData(prev => ({ ...prev, brand: e.target.value }))}
                      placeholder="Ford"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="model">Model *</Label>
                    <Input
                      id="model"
                      value={formData.model}
                      onChange={(e) => setFormData(prev => ({ ...prev, model: e.target.value }))}
                      placeholder="Mustang GT500"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="year">Year *</Label>
                    <Input
                      id="year"
                      type="number"
                      value={formData.year}
                      onChange={(e) => setFormData(prev => ({ ...prev, year: parseInt(e.target.value) }))}
                      placeholder="1967"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="color">Color *</Label>
                    <Input
                      id="color"
                      value={formData.color}
                      onChange={(e) => setFormData(prev => ({ ...prev, color: e.target.value }))}
                      placeholder="Yellow"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="licensePlate">License Plate *</Label>
                    <Input
                      id="licensePlate"
                      value={formData.licensePlate}
                      onChange={(e) => setFormData(prev => ({ ...prev, licensePlate: e.target.value.toUpperCase }))}
                      placeholder="DFG345"
                    />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="vin">VIN (Optional)</Label>
                  <Input
                    id="vin"
                    value={formData.vin}
                    onChange={(e) => setFormData(prev => ({ ...prev, vin: e.target.value }))}
                    placeholder="1HGBH41JXMN109186"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4">
                  <Button variant="outline" onClick={() => router.back()}>
                    Cancel
                  </Button>
                  <Button
                    onClick={() => setCurrentStep(2)}
                    disabled={!formData.memberId || !formData.brand || !formData.model || !formData.licensePlate}
                  >
                    Continue to Photos
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 2: Vehicle Photos */}
          {currentStep === 2 && (
            <Card>
              <CardHeader>
                <CardTitle>Vehicle Photos</CardTitle>
                <CardDescription>Capture all 4 angles of the vehicle</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                <div className="grid md:grid-cols-2 gap-4">
                  {VEHICLE_PHOTO_ANGLES.map((angle) => (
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
                            {angle.label} Captured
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
                          <div className="text-4xl mb-2">{angle.icon}</div>
                          <div className="text-lg font-medium">{angle.label}</div>
                          <Button onClick={() => openCameraFor(angle.key)}>
                            <Camera className="h-4 w-4 mr-2" />
                            Take Photo
                          </Button>
                        </>
                      )}
                    </div>
                  ))}
                </div>

                <div className="flex justify-between gap-3 pt-4">
                  <Button variant="outline" onClick={() => setCurrentStep(1)}>
                    Back
                  </Button>
                  <Button
                    onClick={() => setCurrentStep(3)}
                    disabled={!vehiclePhotosComplete}
                  >
                    Continue to Documents
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 3: Documents */}
          {currentStep === 3 && (
            <Card>
              <CardHeader>
                <CardTitle>Documents</CardTitle>
                <CardDescription>Upload registration and insurance documents</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                {/* Registration Expiry */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="registrationExpiry">Registration Expiry Date</Label>
                    <Input
                      id="registrationExpiry"
                      type="date"
                      value={formData.registrationExpiry}
                      onChange={(e) => setFormData(prev => ({ ...prev, registrationExpiry: e.target.value }))}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="insuranceExpiry">Insurance Expiry Date</Label>
                    <Input
                      id="insuranceExpiry"
                      type="date"
                      value={formData.insuranceExpiry}
                      onChange={(e) => setFormData(prev => ({ ...prev, insuranceExpiry: e.target.value }))}
                    />
                  </div>
                </div>

                {/* Document Photos */}
                <div className="grid md:grid-cols-2 gap-4">
                  {DOCUMENT_PHOTOS.map((doc) => (
                    <div
                      key={doc.key}
                      className="border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center gap-3"
                    >
                      {formData.photos[doc.key] ? (
                        <>
                          <img
                            src={formData.photos[doc.key]}
                            alt={doc.label}
                            className="w-full h-40 object-cover rounded-lg"
                          />
                          <div className="flex items-center gap-2 text-sm text-primary font-medium">
                            <Check className="h-4 w-4" />
                            {doc.label} Captured
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => openCameraFor(doc.key)}
                          >
                            <Camera className="h-4 w-4 mr-2" />
                            Retake
                          </Button>
                        </>
                      ) : (
                        <>
                          <div className="text-4xl mb-2">{doc.icon}</div>
                          <div className="text-lg font-medium">{doc.label}</div>
                          <Button variant="outline" onClick={() => openCameraFor(doc.key)}>
                            <Camera className="h-4 w-4 mr-2" />
                            Take Photo
                          </Button>
                          <p className="text-xs text-muted-foreground text-center">Optional</p>
                        </>
                      )}
                    </div>
                  ))}
                </div>

                <div className="flex justify-between gap-3 pt-4">
                  <Button variant="outline" onClick={() => setCurrentStep(2)}>
                    Back
                  </Button>
                  <Button onClick={handleSubmit} size="lg">
                    <Check className="h-5 w-5 mr-2" />
                    Complete Registration
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Camera Modal */}
          <CameraCapture
            isOpen={isCameraOpen}
            onClose={() => setIsCameraOpen(false)}
            onCapture={handlePhotoCapture}
            title={`Capture ${currentPhotoType}`}
          />
        </div>
      </AppLayout>
    </ProtectedRoute>
  )
}
