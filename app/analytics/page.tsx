'use client'

import { AppLayout } from '@/components/app-layout'
import { ProtectedRoute } from '@/components/protected-route'
import { formatNumber, formatCurrency } from '@/lib/format'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Fuel,
  Wrench,
  Download,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  Pie,
  PieChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from 'recharts'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'

// Mock data
const monthlyServiceCosts = [
  { month: 'Aug', cost: 12500, vehicles: 115 },
  { month: 'Sep', cost: 15200, vehicles: 118 },
  { month: 'Oct', cost: 13800, vehicles: 120 },
  { month: 'Nov', cost: 16500, vehicles: 122 },
  { month: 'Dec', cost: 14200, vehicles: 125 },
  { month: 'Jan', cost: 18900, vehicles: 127 },
  { month: 'Feb', cost: 16100, vehicles: 127 },
]

const serviceTypeData = [
  { name: 'Preventive Maintenance', value: 45, color: 'hsl(var(--chart-1))' },
  { name: 'Repairs', value: 30, color: 'hsl(var(--chart-2))' },
  { name: 'Inspections', value: 15, color: 'hsl(var(--chart-3))' },
  { name: 'Tire Service', value: 10, color: 'hsl(var(--chart-4))' },
]

const fuelConsumption = [
  { month: 'Aug', gasoline: 4200, diesel: 2800, hybrid: 1200 },
  { month: 'Sep', gasoline: 4400, diesel: 2900, hybrid: 1300 },
  { month: 'Oct', gasoline: 4100, diesel: 2700, hybrid: 1250 },
  { month: 'Nov', gasoline: 4500, diesel: 3000, hybrid: 1350 },
  { month: 'Dec', gasoline: 4300, diesel: 2850, hybrid: 1280 },
  { month: 'Jan', gasoline: 4600, diesel: 3100, hybrid: 1400 },
  { month: 'Feb', gasoline: 4450, diesel: 2950, hybrid: 1320 },
]

const vehicleUtilization = [
  { department: 'Operations', utilization: 85 },
  { department: 'Delivery', utilization: 92 },
  { department: 'Sales', utilization: 68 },
  { department: 'Administration', utilization: 45 },
]

export default function AnalyticsPage() {
  return (
    <ProtectedRoute>
      <AppLayout>
        <div className="flex flex-col gap-6 p-6 lg:p-8">
        {/* Page Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              Analytics & Reports
            </h1>
            <p className="text-muted-foreground">
              Track fleet performance, costs, and operational metrics
            </p>
          </div>
          <div className="flex gap-2">
            <Select defaultValue="30days">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Time period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7days">Last 7 days</SelectItem>
                <SelectItem value="30days">Last 30 days</SelectItem>
                <SelectItem value="90days">Last 90 days</SelectItem>
                <SelectItem value="year">This year</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Key Metrics Summary */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Fleet Cost
              </CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">$45,231</div>
              <div className="flex items-center gap-1 text-xs text-primary mt-1">
                <TrendingDown className="h-3 w-3" />
                <span>12% decrease from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Avg Cost per Vehicle
              </CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">$356</div>
              <div className="flex items-center gap-1 text-xs text-destructive mt-1">
                <TrendingUp className="h-3 w-3" />
                <span>5% increase from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Fuel Consumption
              </CardTitle>
              <Fuel className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">8,720 gal</div>
              <div className="flex items-center gap-1 text-xs text-primary mt-1">
                <TrendingDown className="h-3 w-3" />
                <span>3% decrease from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Maintenance Ratio
              </CardTitle>
              <Wrench className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">18%</div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                <span>Fleet maintenance rate</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Grid */}
        <div className="grid gap-6 lg:grid-cols-7">
          {/* Service Costs Trend */}
          <Card className="lg:col-span-4">
            <CardHeader>
              <CardTitle>Monthly Service Costs</CardTitle>
              <CardDescription>Service and maintenance expenses over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  cost: {
                    label: 'Cost',
                    color: 'hsl(var(--chart-1))',
                  },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyServiceCosts}>
                    <defs>
                      <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis
                      dataKey="month"
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={12}
                    />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="rounded-lg border bg-background p-2 shadow-sm">
                              <div className="grid grid-cols-2 gap-2">
                                <div className="flex flex-col">
                                  <span className="text-[0.70rem] uppercase text-muted-foreground">
                                    Cost
                                  </span>
                                  <span className="font-bold text-foreground">
                                    ${payload[0].value ? formatNumber(Number(payload[0].value)) : '0'}
                                  </span>
                                </div>
                              </div>
                            </div>
                          )
                        }
                        return null
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="cost"
                      stroke="hsl(var(--chart-1))"
                      fillOpacity={1}
                      fill="url(#colorCost)"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Service Type Distribution */}
          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle>Service Type Distribution</CardTitle>
              <CardDescription>Breakdown by service category</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  preventive: {
                    label: 'Preventive',
                    color: 'hsl(var(--chart-1))',
                  },
                  repairs: {
                    label: 'Repairs',
                    color: 'hsl(var(--chart-2))',
                  },
                  inspections: {
                    label: 'Inspections',
                    color: 'hsl(var(--chart-3))',
                  },
                  tire: {
                    label: 'Tire Service',
                    color: 'hsl(var(--chart-4))',
                  },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={serviceTypeData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) =>
                        `${name.split(' ')[0]} ${(percent * 100).toFixed(0)}%`
                      }
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {serviceTypeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="rounded-lg border bg-background p-2 shadow-sm">
                              <div className="flex flex-col gap-1">
                                <span className="text-sm font-medium text-foreground">
                                  {payload[0].name}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                  {payload[0].value}% of total
                                </span>
                              </div>
                            </div>
                          )
                        }
                        return null
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        {/* Additional Charts */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Fuel Consumption by Type */}
          <Card>
            <CardHeader>
              <CardTitle>Fuel Consumption by Type</CardTitle>
              <CardDescription>Gallons consumed per fuel type</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  gasoline: {
                    label: 'Gasoline',
                    color: 'hsl(var(--chart-1))',
                  },
                  diesel: {
                    label: 'Diesel',
                    color: 'hsl(var(--chart-2))',
                  },
                  hybrid: {
                    label: 'Hybrid',
                    color: 'hsl(var(--chart-3))',
                  },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={fuelConsumption}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis
                      dataKey="month"
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={12}
                    />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="rounded-lg border bg-background p-2 shadow-sm">
                              <div className="grid gap-2">
                                {payload.map((item, index) => (
                                  <div key={index} className="flex items-center gap-2">
                                    <div
                                      className="h-2 w-2 rounded-full"
                                      style={{ backgroundColor: item.color }}
                                    />
                                    <span className="text-xs text-muted-foreground">
                                      {item.name}:
                                    </span>
                                    <span className="text-xs font-medium">{item.value} gal</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )
                        }
                        return null
                      }}
                    />
                    <Legend />
                    <Bar dataKey="gasoline" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="diesel" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="hybrid" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Vehicle Utilization */}
          <Card>
            <CardHeader>
              <CardTitle>Vehicle Utilization by Department</CardTitle>
              <CardDescription>Average utilization percentage</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  utilization: {
                    label: 'Utilization',
                    color: 'hsl(var(--chart-1))',
                  },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={vehicleUtilization} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis
                      dataKey="department"
                      type="category"
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={12}
                      width={100}
                    />
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="rounded-lg border bg-background p-2 shadow-sm">
                              <div className="flex flex-col">
                                <span className="text-xs font-medium">{payload[0].payload.department}</span>
                                <span className="text-xs text-muted-foreground">
                                  Utilization: {payload[0].value}%
                                </span>
                              </div>
                            </div>
                          )
                        }
                        return null
                      }}
                    />
                    <Bar dataKey="utilization" fill="hsl(var(--chart-1))" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>
        </div>
      </AppLayout>
    </ProtectedRoute>
  )
}
