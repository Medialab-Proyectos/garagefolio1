// Core Types for GarageFolio Enterprise

export type UserRole = 'super_admin' | 'company_admin' | 'facility_manager' | 'staff' | 'member'

export type VehicleStatus = 'pending_registration' | 'registered' | 'checked_in' | 'checked_out' | 'suspended'

export type ServiceStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled'

export type DamageType = 'scratch' | 'dent' | 'broken' | 'missing' | 'other'

export interface Company {
  id: string
  name: string
  contactEmail: string
  contactPhone: string
  address: string
  logo?: string
  createdAt: Date
  updatedAt: Date
}

export interface Facility {
  id: string
  companyId: string
  name: string
  address: string
  contactPhone: string
  capacity: number
  currentOccupancy: number
  operatingHours: {
    open: string
    close: string
  }
  createdAt: Date
  updatedAt: Date
}

export interface Staff {
  id: string
  facilityId: string
  userId: string
  name: string
  email: string
  phone: string
  role: UserRole
  position: string
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Member {
  id: string
  facilityId: string
  name: string
  email: string
  phone: string
  memberNumber: string
  address: string
  emergencyContact: {
    name: string
    phone: string
    relationship: string
  }
  membershipStartDate: Date
  membershipEndDate?: Date
  isActive: boolean
  profilePhoto?: string
  createdAt: Date
  updatedAt: Date
}

export interface Vehicle {
  id: string
  memberId: string
  facilityId: string
  brand: string
  model: string
  year: number
  color: string
  licensePlate: string
  vin?: string
  status: VehicleStatus
  registrationExpiry?: Date
  insuranceExpiry?: Date
  photos: {
    front?: string
    back?: string
    left?: string
    right?: string
    registration?: string
    insurance?: string
  }
  registeredAt?: Date
  createdAt: Date
  updatedAt: Date
}

export interface CheckInOut {
  id: string
  vehicleId: string
  memberId: string
  facilityId: string
  staffId: string
  type: 'check_in' | 'check_out'
  timestamp: Date
  photos: {
    front?: string
    back?: string
    left?: string
    right?: string
    additional?: string[]
  }
  odometer?: number
  fuelLevel?: number
  notes?: string
  damages?: Damage[]
  createdAt: Date
}

export interface Damage {
  id: string
  vehicleId: string
  checkInOutId?: string
  type: DamageType
  severity: 'minor' | 'moderate' | 'severe'
  location: {
    area: string // 'front', 'back', 'left', 'right', 'roof', 'interior'
    x: number // percentage position on diagram
    y: number
  }
  description: string
  photo?: string
  reportedBy: string
  reportedAt: Date
  resolvedAt?: Date
  createdAt: Date
  updatedAt: Date
}

export interface ServiceRequest {
  id: string
  vehicleId: string
  memberId: string
  facilityId: string
  type: string
  description: string
  status: ServiceStatus
  priority: 'low' | 'medium' | 'high' | 'urgent'
  scheduledDate?: Date
  completedDate?: Date
  assignedTo?: string
  cost?: number
  notes?: string
  createdAt: Date
  updatedAt: Date
}

export interface Notification {
  id: string
  userId: string
  type: 'registration_expiring' | 'insurance_expiring' | 'service_due' | 'damage_report' | 'check_in' | 'check_out'
  title: string
  message: string
  data?: Record<string, any>
  read: boolean
  createdAt: Date
}

// Camera capture result type
export interface CapturedPhoto {
  dataUrl: string
  blob: Blob
  timestamp: Date
}

// Form state types
export interface VehicleRegistrationForm {
  memberId: string
  brand: string
  model: string
  year: number
  color: string
  licensePlate: string
  vin?: string
  registrationExpiry?: string
  insuranceExpiry?: string
  photos: {
    front?: string
    back?: string
    left?: string
    right?: string
    registration?: string
    insurance?: string
  }
}

export interface MemberForm {
  name: string
  email: string
  phone: string
  address: string
  emergencyContactName: string
  emergencyContactPhone: string
  emergencyContactRelationship: string
  membershipStartDate: string
  membershipEndDate?: string
  profilePhoto?: string
}
