import { useState, useRef, useCallback } from 'react'
import type { CapturedPhoto } from '@/lib/types'

export function useCamera() {
  const [isOpen, setIsOpen] = useState(false)
  const [isCameraReady, setIsCameraReady] = useState(false)
  const [capturedPhoto, setCapturedPhoto] = useState<CapturedPhoto | null>(null)
  const [error, setError] = useState<string | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const streamRef = useRef<MediaStream | null>(null)

  const openCamera = useCallback(async () => {
    try {
      setError(null)
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'environment',
          width: { ideal: 1920 },
          height: { ideal: 1080 },
        },
      })
      streamRef.current = stream
      setIsOpen(true)
      setIsCameraReady(true)

      // Wait for video element to be ready
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream
        }
      }, 100)
    } catch (err) {
      console.error('[v0] Camera access error:', err)
      setError('Unable to access camera. Please check permissions.')
    }
  }, [])

  const closeCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
      streamRef.current = null
    }
    setIsOpen(false)
    setIsCameraReady(false)
    setCapturedPhoto(null)
  }, [])

  const capturePhoto = useCallback((): CapturedPhoto | null => {
    if (!videoRef.current || !isCameraReady) {
      return null
    }

    const video = videoRef.current
    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight

    const ctx = canvas.getContext('2d')
    if (!ctx) return null

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height)

    return new Promise<CapturedPhoto>((resolve) => {
      canvas.toBlob((blob) => {
        if (blob) {
          const dataUrl = canvas.toDataURL('image/jpeg', 0.9)
          const photo: CapturedPhoto = {
            dataUrl,
            blob,
            timestamp: new Date(),
          }
          setCapturedPhoto(photo)
          resolve(photo)
        }
      }, 'image/jpeg', 0.9)
    }) as any
  }, [isCameraReady])

  const retakePhoto = useCallback(() => {
    setCapturedPhoto(null)
  }, [])

  return {
    isOpen,
    isCameraReady,
    capturedPhoto,
    error,
    videoRef,
    openCamera,
    closeCamera,
    capturePhoto,
    retakePhoto,
  }
}
