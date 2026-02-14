'use client'

import { useEffect } from 'react'
import { useCamera } from '@/hooks/use-camera'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Camera, X, RotateCcw } from 'lucide-react'
import type { CapturedPhoto } from '@/lib/types'

interface CameraCaptureProps {
  isOpen: boolean
  onClose: () => void
  onCapture: (photo: CapturedPhoto) => void
  title?: string
}

export function CameraCapture({ isOpen, onClose, onCapture, title = 'Take Photo' }: CameraCaptureProps) {
  const {
    isCameraReady,
    capturedPhoto,
    error,
    videoRef,
    openCamera,
    closeCamera,
    capturePhoto,
    retakePhoto,
  } = useCamera()

  useEffect(() => {
    if (isOpen) {
      openCamera()
    } else {
      closeCamera()
    }

    return () => {
      closeCamera()
    }
  }, [isOpen, openCamera, closeCamera])

  const handleCapture = () => {
    const photo = capturePhoto()
    if (photo) {
      // Photo is already set in state by capturePhoto
    }
  }

  const handleConfirm = () => {
    if (capturedPhoto) {
      onCapture(capturedPhoto)
      closeCamera()
      onClose()
    }
  }

  const handleRetake = () => {
    retakePhoto()
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>

        <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
          {error ? (
            <div className="absolute inset-0 flex items-center justify-center text-white">
              <div className="text-center p-4">
                <Camera className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>{error}</p>
              </div>
            </div>
          ) : capturedPhoto ? (
            <img
              src={capturedPhoto.dataUrl}
              alt="Captured"
              className="w-full h-full object-contain"
            />
          ) : (
            <>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
              />
              {!isCameraReady && (
                <div className="absolute inset-0 flex items-center justify-center text-white">
                  <div className="text-center">
                    <Camera className="h-12 w-12 mx-auto mb-4 animate-pulse" />
                    <p>Initializing camera...</p>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        <div className="flex justify-center gap-3 mt-4">
          {capturedPhoto ? (
            <>
              <Button onClick={handleRetake} variant="outline" size="lg">
                <RotateCcw className="h-5 w-5 mr-2" />
                Retake
              </Button>
              <Button onClick={handleConfirm} size="lg">
                Confirm & Use Photo
              </Button>
            </>
          ) : (
            <>
              <Button onClick={onClose} variant="outline" size="lg">
                <X className="h-5 w-5 mr-2" />
                Cancel
              </Button>
              <Button onClick={handleCapture} disabled={!isCameraReady} size="lg">
                <Camera className="h-5 w-5 mr-2" />
                Take Photo
              </Button>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
