import React, { useEffect, useRef, useState, useMemo } from "react"

interface Icon {
    x: number
    y: number
    z: number
    scale: number
    opacity: number
    id: number
}

interface IconCloudProps {
    iconSlugs: string[]
    className?: string
}

function easeOutCubic(t: number): number {
    return 1 - Math.pow(1 - t, 3)
}

export function InteractiveIconCloud({ iconSlugs, className }: IconCloudProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const containerRef = useRef<HTMLDivElement>(null)

    const [iconPositions, setIconPositions] = useState<Icon[]>([])
    const [rotation, setRotation] = useState({ x: 0, y: 0 })
    const [isDragging, setIsDragging] = useState(false)
    const [lastMousePos, setLastMousePos] = useState({ x: 0, y: 0 })
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
    const [targetRotation, setTargetRotation] = useState<{
        x: number
        y: number
        startX: number
        startY: number
        distance: number
        startTime: number
        duration: number
    } | null>(null)

    const rotationRef = useRef(rotation)
    const animationFrameRef = useRef<number>(0)
    const iconCanvasesRef = useRef<HTMLCanvasElement[]>([])
    const imagesLoadedRef = useRef<boolean[]>([])
    const [dimensions, setDimensions] = useState({ width: 400, height: 400 })

    // 1. Handle Responsiveness
    useEffect(() => {
        if (!containerRef.current) return
        const resizeObserver = new ResizeObserver((entries) => {
            for (let entry of entries) {
                setDimensions({
                    width: entry.contentRect.width,
                    height: entry.contentRect.height,
                })
            }
        })
        resizeObserver.observe(containerRef.current)
        return () => resizeObserver.disconnect()
    }, [])

    // 2. Update Canvas Dimensions
    useEffect(() => {
        if (canvasRef.current) {
            canvasRef.current.width = dimensions.width
            canvasRef.current.height = dimensions.height
        }
    }, [dimensions])

    // 3. Prepare Layout (Fibonacci Sphere)
    useEffect(() => {
        const numIcons = iconSlugs.length
        const newIcons: Icon[] = []

        const offset = 2 / numIcons
        const increment = Math.PI * (3 - Math.sqrt(5))

        for (let i = 0; i < numIcons; i++) {
            const y = i * offset - 1 + offset / 2
            const r = Math.sqrt(1 - y * y)
            const phi = i * increment

            const x = Math.cos(phi) * r
            const z = Math.sin(phi) * r

            newIcons.push({ x, y, z, scale: 1, opacity: 1, id: i })
        }
        setIconPositions(newIcons)
    }, [iconSlugs])

    // 4. Load Images from CDN
    useEffect(() => {
        imagesLoadedRef.current = new Array(iconSlugs.length).fill(false)

        // Higher resolution for clearer icons
        const ICON_SIZE = 80

        const newIconCanvases = iconSlugs.map((slug, index) => {
            const offscreen = document.createElement("canvas")
            offscreen.width = ICON_SIZE
            offscreen.height = ICON_SIZE
            const ctx = offscreen.getContext("2d")

            if (ctx) {
                const img = new Image()
                img.crossOrigin = "anonymous"
                img.src = `https://cdn.simpleicons.org/${slug}`

                img.onload = () => {
                    ctx.clearRect(0, 0, ICON_SIZE, ICON_SIZE)
                    ctx.drawImage(img, 0, 0, ICON_SIZE, ICON_SIZE)
                    imagesLoadedRef.current[index] = true
                }
            }
            return offscreen
        })

        iconCanvasesRef.current = newIconCanvases
    }, [iconSlugs])

    // Helper to get client coordinates from mouse or touch event
    const getClientCoords = (e: React.MouseEvent | React.TouchEvent) => {
        if ('touches' in e) {
            if (e.touches.length > 0) {
                return { x: e.touches[0].clientX, y: e.touches[0].clientY };
            }
            return null; // No touch points
        }
        return { x: e.clientX, y: e.clientY };
    };

    // 5. Mouse/Touch Interaction Handlers
    const handlePointerDown = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
        const coords = getClientCoords(e);
        if (!coords) return;

        const rect = canvasRef.current?.getBoundingClientRect();
        if (!rect) return;

        setIsDragging(true);
        setLastMousePos({ x: coords.x, y: coords.y });
        setTargetRotation(null); // Stop any ongoing inertia animation
    };

    const handlePointerMove = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
        const coords = getClientCoords(e);
        if (!coords) return;

        const rect = canvasRef.current?.getBoundingClientRect();
        if (rect) {
            setMousePos({
                x: coords.x - rect.left,
                y: coords.y - rect.top
            });
        }

        if (isDragging) {
            e.preventDefault(); // Prevent scrolling/zooming on touch devices ONLY when dragging
            const deltaX = coords.x - lastMousePos.x;
            const deltaY = coords.y - lastMousePos.y;

            rotationRef.current = {
                x: rotationRef.current.x + deltaY * 0.002,
                y: rotationRef.current.y + deltaX * 0.002
            };

            setLastMousePos({ x: coords.x, y: coords.y });
        }
    };

    const handlePointerUp = () => {
        setIsDragging(false);
    };

    // 6. Animation Loop
    useEffect(() => {
        const canvas = canvasRef.current
        const ctx = canvas?.getContext("2d")
        if (!canvas || !ctx) return

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height)

            const centerX = canvas.width / 2
            const centerY = canvas.height / 2

            // Dynamic Scale: Cloud takes up roughly 70-80% of the smallest dimension
            const minDim = Math.min(canvas.width, canvas.height)
            const radius = minDim * 0.35 // 70% diameter total

            // Basic auto-rotation based on mouse position relative to center
            const dx = mousePos.x - centerX
            const dy = mousePos.y - centerY

            if (!isDragging && !targetRotation) {
                const speed = 0.0001 + (Math.sqrt(dx * dx + dy * dy) / minDim) * 0.01

                // Rotate towards mouse lightly
                rotationRef.current.x += (dy / canvas.height) * speed
                rotationRef.current.y += (dx / canvas.width) * speed
            }

            // Draw Icons
            iconPositions.forEach((icon, index) => {
                // Rotate Point
                const cosX = Math.cos(rotationRef.current.x)
                const sinX = Math.sin(rotationRef.current.x)
                const cosY = Math.cos(rotationRef.current.y)
                const sinY = Math.sin(rotationRef.current.y)

                const rotX = icon.x * cosY - icon.z * sinY
                const rotZ = icon.x * sinY + icon.z * cosY
                const rotY = icon.y * cosX + rotZ * sinX

                // 3D Perspective Projection
                const scale = (rotZ + 2) / 3 // Depth scale (z goes -1 to 1)
                const alpha = Math.max(0.1, Math.min(1, (rotZ + 1.5) / 2.5))

                const screenX = centerX + rotX * radius
                const screenY = centerY + rotY * radius

                ctx.save()
                ctx.translate(screenX, screenY)
                ctx.scale(scale, scale)
                ctx.globalAlpha = alpha

                if (iconCanvasesRef.current[index] && imagesLoadedRef.current[index]) {
                    // Draw centered
                    // Display size: 42px baseline * scale
                    const displaySize = 42
                    ctx.drawImage(iconCanvasesRef.current[index], -displaySize / 2, -displaySize / 2, displaySize, displaySize)
                } else {
                    // Placeholder dot
                    ctx.beginPath()
                    ctx.arc(0, 0, 4, 0, Math.PI * 2)
                    ctx.fillStyle = "black"
                    ctx.fill()
                }

                ctx.restore()
            })

            animationFrameRef.current = requestAnimationFrame(animate)
        }

        animate()
        return () => cancelAnimationFrame(animationFrameRef.current)
    }, [iconPositions, dimensions, isDragging, mousePos])

    return (
        <div ref={containerRef} className={`w-full h-full min-h-[400px] ${className || ""}`}>
            <canvas
                ref={canvasRef}
                onMouseDown={handlePointerDown}
                onMouseMove={handlePointerMove}
                onMouseUp={handlePointerUp}
                onMouseLeave={handlePointerUp} // Treat mouse leaving as mouse up
                onTouchStart={handlePointerDown}
                onTouchMove={handlePointerMove}
                onTouchEnd={handlePointerUp}
                className="cursor-pointer" // Removed 'touch-none' to allow page scrolling when not dragging
            />
        </div>
    )
}
