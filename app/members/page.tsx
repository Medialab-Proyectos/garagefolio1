'use client'

import { useState, useEffect } from 'react'
import { AppLayout } from '@/components/app-layout'
import { ProtectedRoute } from '@/components/protected-route'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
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
import { CameraCapture } from '@/components/camera-capture'
import { Plus, Search, UserCircle, Phone, Mail, Calendar, AlertCircle, Camera, Edit, Eye } from 'lucide-react'
import { dataStore, getMembersByFacility } from '@/lib/data-store'
import type { Member, CapturedPhoto } from '@/lib/types'
import { formatDate } from '@/lib/format'

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isCameraOpen, setIsCameraOpen] = useState(false)
  const [selectedMember, setSelectedMember] = useState<Member | null>(null)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    emergencyContactName: '',
    emergencyContactPhone: '',
    emergencyContactRelationship: '',
    membershipStartDate: new Date().toISOString().split('T')[0],
    profilePhoto: '',
  })

  useEffect(() => {
    // Load members from facility-1
    setMembers(getMembersByFacility('facility-1'))
  }, [])

  const filteredMembers = members.filter(member =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.memberNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handlePhotoCapture = (photo: CapturedPhoto) => {
    setFormData(prev => ({ ...prev, profilePhoto: photo.dataUrl }))
    setIsCameraOpen(false)
  }

  const handleSubmit = () => {
    const newMember: Member = {
      id: `member-${Date.now()}`,
      facilityId: 'facility-1',
      memberNumber: `MEM-${String(members.length + 1).padStart(3, '0')}`,
      ...formData,
      emergencyContact: {
        name: formData.emergencyContactName,
        phone: formData.emergencyContactPhone,
        relationship: formData.emergencyContactRelationship,
      },
      membershipStartDate: new Date(formData.membershipStartDate),
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    dataStore.members.push(newMember)
    setMembers([...dataStore.members])
    setIsAddDialogOpen(false)
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      address: '',
      emergencyContactName: '',
      emergencyContactPhone: '',
      emergencyContactRelationship: '',
      membershipStartDate: new Date().toISOString().split('T')[0],
      profilePhoto: '',
    })
  }

  const handleViewMember = (member: Member) => {
    setSelectedMember(member)
    setIsViewDialogOpen(true)
  }

  const activeMembers = members.filter(m => m.isActive).length
  const expiringMemberships = members.filter(m => {
    if (!m.membershipEndDate) return false
    const daysUntilExpiry = Math.floor((m.membershipEndDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24))
    return daysUntilExpiry <= 30 && daysUntilExpiry >= 0
  }).length

  return (
    <ProtectedRoute>
      <AppLayout>
        <div className="flex flex-col gap-6 p-6 lg:p-8">
          {/* Header */}
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Members</h1>
              <p className="text-muted-foreground">Manage facility members and memberships</p>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button size="lg">
                  <Plus className="h-5 w-5 mr-2" />
                  Add Member
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Add New Member</DialogTitle>
                  <DialogDescription>
                    Register a new member to the facility
                  </DialogDescription>
                </DialogHeader>

                <div className="grid gap-6">
                  {/* Profile Photo */}
                  <div className="flex flex-col items-center gap-3">
                    {formData.profilePhoto ? (
                      <img
                        src={formData.profilePhoto}
                        alt="Profile"
                        className="w-32 h-32 rounded-full object-cover border-4 border-primary"
                      />
                    ) : (
                      <div className="w-32 h-32 rounded-full bg-muted flex items-center justify-center">
                        <UserCircle className="h-20 w-20 text-muted-foreground" />
                      </div>
                    )}
                    <Button onClick={() => setIsCameraOpen(true)} variant="outline">
                      <Camera className="h-4 w-4 mr-2" />
                      {formData.profilePhoto ? 'Retake Photo' : 'Take Photo'}
                    </Button>
                  </div>

                  {/* Personal Information */}
                  <div className="grid gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="Ex: John Smith"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                          placeholder="example@email.com"
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                          placeholder="Ex: +1 435 54645"
                        />
                      </div>
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="address">Address</Label>
                      <Input
                        id="address"
                        value={formData.address}
                        onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                        placeholder="123 Main St, City, State ZIP"
                      />
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="membershipStartDate">Membership Start Date *</Label>
                      <Input
                        id="membershipStartDate"
                        type="date"
                        value={formData.membershipStartDate}
                        onChange={(e) => setFormData(prev => ({ ...prev, membershipStartDate: e.target.value }))}
                      />
                    </div>
                  </div>

                  {/* Emergency Contact */}
                  <div className="border-t pt-4">
                    <h3 className="font-semibold mb-4">Emergency Contact</h3>
                    <div className="grid gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="emergencyName">Contact Name *</Label>
                        <Input
                          id="emergencyName"
                          value={formData.emergencyContactName}
                          onChange={(e) => setFormData(prev => ({ ...prev, emergencyContactName: e.target.value }))}
                          placeholder="Contact name"
                        />
                      </div>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="grid gap-2">
                          <Label htmlFor="emergencyPhone">Contact Phone *</Label>
                          <Input
                            id="emergencyPhone"
                            value={formData.emergencyContactPhone}
                            onChange={(e) => setFormData(prev => ({ ...prev, emergencyContactPhone: e.target.value }))}
                            placeholder="+1 435 54645"
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="emergencyRelationship">Relationship *</Label>
                          <Input
                            id="emergencyRelationship"
                            value={formData.emergencyContactRelationship}
                            onChange={(e) => setFormData(prev => ({ ...prev, emergencyContactRelationship: e.target.value }))}
                            placeholder="e.g., Spouse, Parent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-4">
                    <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleSubmit}>
                      Create Member
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Stats Cards */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Members</CardTitle>
                <UserCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{members.length}</div>
                <p className="text-xs text-muted-foreground">
                  {activeMembers} active
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Expiring Soon</CardTitle>
                <AlertCircle className="h-4 w-4 text-destructive" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{expiringMemberships}</div>
                <p className="text-xs text-muted-foreground">
                  Within 30 days
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">New This Month</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {members.filter(m => {
                    const monthAgo = new Date()
                    monthAgo.setMonth(monthAgo.getMonth() - 1)
                    return m.createdAt >= monthAgo
                  }).length}
                </div>
                <p className="text-xs text-muted-foreground">
                  Last 30 days
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Members Table */}
          <Card>
            <CardHeader>
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <CardTitle>All Members</CardTitle>
                  <CardDescription>View and manage member information</CardDescription>
                </div>
                <div className="relative w-full md:w-72">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search members..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="relative w-full overflow-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Member</TableHead>
                      <TableHead>Member #</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>Membership</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredMembers.map((member) => (
                      <TableRow key={member.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            {member.profilePhoto ? (
                              <img
                                src={member.profilePhoto}
                                alt={member.name}
                                className="w-10 h-10 rounded-full object-cover"
                              />
                            ) : (
                              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                                <UserCircle className="h-6 w-6 text-muted-foreground" />
                              </div>
                            )}
                            <div>
                              <div className="font-medium">{member.name}</div>
                              <div className="text-sm text-muted-foreground">{member.address}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{member.memberNumber}</Badge>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex items-center gap-1 text-sm">
                              <Mail className="h-3 w-3 text-muted-foreground" />
                              {member.email}
                            </div>
                            <div className="flex items-center gap-1 text-sm">
                              <Phone className="h-3 w-3 text-muted-foreground" />
                              {member.phone}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div>Started: {formatDate(member.membershipStartDate)}</div>
                            {member.membershipEndDate && (
                              <div className="text-muted-foreground">
                                Expires: {formatDate(member.membershipEndDate)}
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={member.isActive ? 'default' : 'secondary'}>
                            {member.isActive ? 'Active' : 'Inactive'}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleViewMember(member)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          {/* Camera Capture Modal */}
          <CameraCapture
            isOpen={isCameraOpen}
            onClose={() => setIsCameraOpen(false)}
            onCapture={handlePhotoCapture}
            title="Take Member Photo"
          />

          {/* View Member Dialog */}
          <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Member Details</DialogTitle>
              </DialogHeader>
              {selectedMember && (
                <div className="grid gap-6">
                  <div className="flex items-center gap-4">
                    {selectedMember.profilePhoto ? (
                      <img
                        src={selectedMember.profilePhoto}
                        alt={selectedMember.name}
                        className="w-24 h-24 rounded-full object-cover border-4 border-primary"
                      />
                    ) : (
                      <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center">
                        <UserCircle className="h-16 w-16 text-muted-foreground" />
                      </div>
                    )}
                    <div>
                      <h3 className="text-2xl font-bold">{selectedMember.name}</h3>
                      <Badge className="mt-1">{selectedMember.memberNumber}</Badge>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <h4 className="font-semibold">Contact Information</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4 text-muted-foreground" />
                          {selectedMember.email}
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          {selectedMember.phone}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold">Emergency Contact</h4>
                      <div className="space-y-2 text-sm">
                        <div>{selectedMember.emergencyContact.name}</div>
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          {selectedMember.emergencyContact.phone}
                        </div>
                        <div className="text-muted-foreground">
                          {selectedMember.emergencyContact.relationship}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </div>
      </AppLayout>
    </ProtectedRoute>
  )
}
