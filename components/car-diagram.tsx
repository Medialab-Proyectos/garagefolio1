'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { Damage } from '@/lib/types'

interface CarDiagramProps {
  damages: Damage[]
  onAddDamage?: (x: number, y: number, area: string) => void
  interactive?: boolean
  view: 'top' | 'front' | 'back' | 'left' | 'right'
}

export function CarDiagram({ damages, onAddDamage, interactive = false, view }: CarDiagramProps) {
  const [hoveredArea, setHoveredArea] = useState<string | null>(null)

  const handleClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!interactive || !onAddDamage) return

    const svg = e.currentTarget
    const rect = svg.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100

    // Determine area based on view and click position
    let area = view
    onAddDamage(x, y, area)
  }

  const viewDamages = damages.filter(d => d.location.area === view)

  return (
    <div className="relative">
      <div className="aspect-[4/3] bg-muted rounded-lg overflow-hidden relative border-2 border-border">
        <svg
          viewBox="0 0 400 300"
          className={`w-full h-full ${interactive ? 'cursor-crosshair' : ''}`}
          onClick={handleClick}
        >
          {/* Car Outline based on view */}
          {view === 'top' && (
            <g>
              {/* Top view outline */}
              <rect x="100" y="50" width="200" height="200" fill="none" stroke="currentColor" strokeWidth="2" rx="20" />
              <rect x="120" y="70" width="160" height="160" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.3" />
              {/* Windows */}
              <rect x="140" y="100" width="120" height="50" fill="none" stroke="currentColor" strokeWidth="1" />
              <rect x="140" y="170" width="120" height="50" fill="none" stroke="currentColor" strokeWidth="1" />
            </g>
          )}

          {view === 'front' && (
            <g>
              {/* Front view outline */}
              <ellipse cx="200" cy="150" rx="120" ry="100" fill="none" stroke="currentColor" strokeWidth="2" />
              {/* Windshield */}
              <path d="M 120 120 Q 200 100 280 120" fill="none" stroke="currentColor" strokeWidth="1" />
              {/* Headlights */}
              <circle cx="140" cy="180" r="15" fill="none" stroke="currentColor" strokeWidth="2" />
              <circle cx="260" cy="180" r="15" fill="none" stroke="currentColor" strokeWidth="2" />
            </g>
          )}

          {view === 'back' && (
            <g>
              {/* Back view outline */}
              <ellipse cx="200" cy="150" rx="120" ry="100" fill="none" stroke="currentColor" strokeWidth="2" />
              {/* Rear window */}
              <path d="M 120 120 Q 200 100 280 120" fill="none" stroke="currentColor" strokeWidth="1" />
              {/* Taillights */}
              <circle cx="140" cy="180" r="15" fill="none" stroke="currentColor" strokeWidth="2" />
              <circle cx="260" cy="180" r="15" fill="none" stroke="currentColor" strokeWidth="2" />
            </g>
          )}

          {(view === 'left' || view === 'right') && (
            <g>
              {/* Side view outline */}
              <path d="M 50 150 L 100 120 L 180 110 L 280 110 L 340 130 L 350 150 L 340 180 L 50 180 Z" 
                fill="none" stroke="currentColor" strokeWidth="2" />
              {/* Windows */}
              <rect x="110" y="120" width="60" height="30" fill="none" stroke="currentColor" strokeWidth="1" />
              <rect x="180" y="120" width="80" height="30" fill="none" stroke="currentColor" strokeWidth="1" />
              {/* Wheels */}
              <circle cx="120" cy="180" r="20" fill="none" stroke="currentColor" strokeWidth="2" />
              <circle cx="300" cy="180" r="20" fill="none" stroke="currentColor" strokeWidth="2" />
            </g>
          )}

          {/* Damage Markers */}
          {viewDamages.map((damage) => (
            <g key={damage.id}>
              <circle
                cx={(damage.location.x / 100) * 400}
                cy={(damage.location.y / 100) * 300}
                r="8"
                className={
                  damage.severity === 'minor' ? 'fill-yellow-500' :
                  damage.severity === 'moderate' ? 'fill-orange-500' :
                  'fill-destructive'
                }
                opacity="0.8"
              />
              <text
                x={(damage.location.x / 100) * 400}
                y={(damage.location.y / 100) * 300}
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-white text-xs font-bold"
              >
                !
              </text>
            </g>
          ))}
        </svg>

        {/* Interactive hint */}
        {interactive && (
          <div className="absolute bottom-2 right-2">
            <Badge variant="secondary" className="text-xs">
              Click to add damage
            </Badge>
          </div>
        )}
      </div>

      {/* Damage Legend */}
      {viewDamages.length > 0 && (
        <div className="mt-4 space-y-2">
          <div className="text-sm font-medium">Damages on this view:</div>
          <div className="flex flex-wrap gap-2">
            {viewDamages.map((damage) => (
              <Badge
                key={damage.id}
                variant={
                  damage.severity === 'minor' ? 'secondary' :
                  damage.severity === 'moderate' ? 'default' :
                  'destructive'
                }
              >
                {damage.type} - {damage.severity}
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
