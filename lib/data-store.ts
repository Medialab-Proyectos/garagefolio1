// Mock Data Store - In production, this would be replaced with a real database

import type { Company, Facility, Staff, Member, Vehicle, CheckInOut, Damage, ServiceRequest } from './types'

// Mock data storage
export const dataStore = {
  companies: [] as Company[],
  facilities: [] as Facility[],
  staff: [] as Staff[],
  members: [] as Member[],
  vehicles: [] as Vehicle[],
  checkInOuts: [] as CheckInOut[],
  damages: [] as Damage[],
  serviceRequests: [] as ServiceRequest[],
}

// Initialize with sample data
export function initializeSampleData() {
  // Sample Company
  const company: Company = {
    id: 'company-1',
    name: 'Premium Garage Co.',
    contactEmail: 'contact@premiumgarage.com',
    contactPhone: '+1 (555) 123-4567',
    address: '123 Main Street, Los Angeles, CA 90001',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  }
  dataStore.companies.push(company)

  // Sample Facility
  const facility: Facility = {
    id: 'facility-1',
    companyId: 'company-1',
    name: 'Downtown Parking Garage',
    address: '456 Park Ave, Los Angeles, CA 90002',
    contactPhone: '+1 (555) 234-5678',
    capacity: 200,
    currentOccupancy: 145,
    operatingHours: {
      open: '06:00',
      close: '22:00',
    },
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  }
  dataStore.facilities.push(facility)

  // Sample Staff
  const staff1: Staff = {
    id: 'staff-1',
    facilityId: 'facility-1',
    userId: 'user-1',
    name: 'John Manager',
    email: 'john@premiumgarage.com',
    phone: '+1 (555) 345-6789',
    role: 'facility_manager',
    position: 'Facility Manager',
    isActive: true,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
  }
  dataStore.staff.push(staff1)

  // Sample Members
  const members: Member[] = [
    {
      id: 'member-1',
      facilityId: 'facility-1',
      name: 'Alice Johnson',
      email: 'alice.johnson@email.com',
      phone: '+1 (555) 111-2222',
      memberNumber: 'MEM-001',
      address: '789 Oak Street, Los Angeles, CA 90003',
      emergencyContact: {
        name: 'Bob Johnson',
        phone: '+1 (555) 111-3333',
        relationship: 'Spouse',
      },
      membershipStartDate: new Date('2024-01-01'),
      isActive: true,
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-01'),
    },
    {
      id: 'member-2',
      facilityId: 'facility-1',
      name: 'Carlos Rodriguez',
      email: 'carlos.r@email.com',
      phone: '+1 (555) 222-3333',
      memberNumber: 'MEM-002',
      address: '321 Elm Street, Los Angeles, CA 90004',
      emergencyContact: {
        name: 'Maria Rodriguez',
        phone: '+1 (555) 222-4444',
        relationship: 'Sister',
      },
      membershipStartDate: new Date('2024-02-01'),
      isActive: true,
      createdAt: new Date('2024-02-01'),
      updatedAt: new Date('2024-02-01'),
    },
  ]
  dataStore.members.push(...members)

  // Sample Vehicles
  const vehicles: Vehicle[] = [
    {
      id: 'vehicle-1',
      memberId: 'member-1',
      facilityId: 'facility-1',
      brand: 'Toyota',
      model: 'Camry',
      year: 2022,
      color: 'Silver',
      licensePlate: 'ABC1234',
      vin: '1HGBH41JXMN109186',
      status: 'checked_in',
      registrationExpiry: new Date('2025-06-15'),
      insuranceExpiry: new Date('2025-03-20'),
      photos: {},
      registeredAt: new Date('2024-01-05'),
      createdAt: new Date('2024-01-05'),
      updatedAt: new Date('2024-02-14'),
    },
    {
      id: 'vehicle-2',
      memberId: 'member-1',
      facilityId: 'facility-1',
      brand: 'Honda',
      model: 'Civic',
      year: 2023,
      color: 'Blue',
      licensePlate: 'XYZ5678',
      status: 'registered',
      registrationExpiry: new Date('2025-08-30'),
      insuranceExpiry: new Date('2025-05-15'),
      photos: {},
      registeredAt: new Date('2024-03-10'),
      createdAt: new Date('2024-03-10'),
      updatedAt: new Date('2024-03-10'),
    },
    {
      id: 'vehicle-3',
      memberId: 'member-2',
      facilityId: 'facility-1',
      brand: 'Ford',
      model: 'Mustang',
      year: 2021,
      color: 'Red',
      licensePlate: 'DEF9012',
      status: 'checked_out',
      registrationExpiry: new Date('2025-04-10'),
      insuranceExpiry: new Date('2025-02-28'),
      photos: {},
      registeredAt: new Date('2024-02-15'),
      createdAt: new Date('2024-02-15'),
      updatedAt: new Date('2024-02-14'),
    },
  ]
  dataStore.vehicles.push(...vehicles)
}

// Helper functions for data access
export function getMembersByFacility(facilityId: string): Member[] {
  return dataStore.members.filter(m => m.facilityId === facilityId)
}

export function getVehiclesByMember(memberId: string): Vehicle[] {
  return dataStore.vehicles.filter(v => v.memberId === memberId)
}

export function getVehiclesByFacility(facilityId: string): Vehicle[] {
  return dataStore.vehicles.filter(v => v.facilityId === facilityId)
}

export function getCheckedInVehicles(facilityId: string): Vehicle[] {
  return dataStore.vehicles.filter(v => v.facilityId === facilityId && v.status === 'checked_in')
}

export function getVehicleCheckHistory(vehicleId: string): CheckInOut[] {
  return dataStore.checkInOuts.filter(c => c.vehicleId === vehicleId)
}

export function getVehicleDamages(vehicleId: string): Damage[] {
  return dataStore.damages.filter(d => d.vehicleId === vehicleId)
}

// Initialize sample data
if (typeof window !== 'undefined') {
  initializeSampleData()
}
