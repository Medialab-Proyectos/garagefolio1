'use client'

import { AppLayout } from '@/components/app-layout'
import { ProtectedRoute } from '@/components/protected-route'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Car,
  Wrench,
  AlertCircle,
  TrendingUp,
  Calendar,
  DollarSign,
  Clock,
  CheckCircle,
} from 'lucide-react'

export default function Page() {
  return (
    <ProtectedRoute>
      <AppLayout>
      <div className="flex flex-col gap-6 p-6 lg:p-8">
        {/* Page Header */}
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's an overview of your fleet operations.
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Active Vehicles
              </CardTitle>
              <Car className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">127</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-primary">+4</span> from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Pending Services
              </CardTitle>
              <Wrench className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">23</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-destructive">+7</span> from last week
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Maintenance Alerts
              </CardTitle>
              <AlertCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">8</div>
              <p className="text-xs text-muted-foreground mt-1">
                3 critical, 5 warning
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Monthly Cost
              </CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">$45,231</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-primary">-12%</span> from last month
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-7">
          {/* Recent Service Requests */}
          <Card className="lg:col-span-4">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Recent Service Requests</CardTitle>
                  <CardDescription>Latest maintenance and repair tickets</CardDescription>
                </div>
                <Button size="sm">View All</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    id: 'SR-1247',
                    vehicle: 'Ford F-150 - FLT-2041',
                    service: 'Oil Change + Tire Rotation',
                    status: 'in-progress',
                    time: '2 hours ago',
                  },
                  {
                    id: 'SR-1246',
                    vehicle: 'Chevrolet Silverado - FLT-2038',
                    service: 'Brake Inspection',
                    status: 'pending',
                    time: '5 hours ago',
                  },
                  {
                    id: 'SR-1245',
                    vehicle: 'Toyota Camry - FLT-2019',
                    service: 'Engine Diagnostic',
                    status: 'completed',
                    time: '1 day ago',
                  },
                  {
                    id: 'SR-1244',
                    vehicle: 'Honda Accord - FLT-2007',
                    service: 'Transmission Service',
                    status: 'in-progress',
                    time: '1 day ago',
                  },
                ].map((request) => (
                  <div
                    key={request.id}
                    className="flex items-center justify-between border-b border-border pb-4 last:border-0 last:pb-0"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-foreground">{request.vehicle}</p>
                        <Badge
                          variant={
                            request.status === 'completed'
                              ? 'default'
                              : request.status === 'in-progress'
                                ? 'secondary'
                                : 'outline'
                          }
                        >
                          {request.status === 'completed'
                            ? 'Completed'
                            : request.status === 'in-progress'
                              ? 'In Progress'
                              : 'Pending'}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{request.service}</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {request.time}
                      </p>
                    </div>
                    <Button variant="ghost" size="sm">
                      View
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Maintenance */}
          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle>Upcoming Maintenance</CardTitle>
              <CardDescription>Scheduled service dates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    vehicle: 'FLT-2041',
                    service: 'Annual Inspection',
                    date: 'Feb 18, 2026',
                    priority: 'high',
                  },
                  {
                    vehicle: 'FLT-2038',
                    service: '50K Mile Service',
                    date: 'Feb 22, 2026',
                    priority: 'medium',
                  },
                  {
                    vehicle: 'FLT-2019',
                    service: 'Tire Replacement',
                    date: 'Feb 28, 2026',
                    priority: 'low',
                  },
                  {
                    vehicle: 'FLT-2007',
                    service: 'Coolant Flush',
                    date: 'Mar 5, 2026',
                    priority: 'low',
                  },
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-secondary">
                      <Calendar className="h-4 w-4 text-secondary-foreground" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-foreground">{item.vehicle}</p>
                        <Badge
                          variant={
                            item.priority === 'high'
                              ? 'destructive'
                              : item.priority === 'medium'
                                ? 'default'
                                : 'secondary'
                          }
                          className="text-xs"
                        >
                          {item.priority}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{item.service}</p>
                      <p className="text-xs text-muted-foreground">{item.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common fleet management tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Button className="h-auto flex-col gap-2 p-6" variant="outline">
                <Car className="h-6 w-6" />
                <span className="font-medium">Add Vehicle</span>
              </Button>
              <Button className="h-auto flex-col gap-2 p-6" variant="outline">
                <Wrench className="h-6 w-6" />
                <span className="font-medium">Create Service Request</span>
              </Button>
              <Button className="h-auto flex-col gap-2 p-6" variant="outline">
                <TrendingUp className="h-6 w-6" />
                <span className="font-medium">View Reports</span>
              </Button>
              <Button className="h-auto flex-col gap-2 p-6" variant="outline">
                <CheckCircle className="h-6 w-6" />
                <span className="font-medium">Complete Inspection</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
    </ProtectedRoute>
  )
}
