'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import type { Region } from '@/lib/regions'

const COLORS = {
  cobalt: 0x0284c7,
  teal: 0x0d9488,
  slate: 0x94a3b8,
  line: 0x334155,
  hub: 0xf8fafc,
}

type Kind = 'network' | 'printer' | 'camera'

const satellites: { kind: Kind; offset: [number, number, number] }[] = [
  { kind: 'network', offset: [-0.9, 0.9, 0.3] },
  { kind: 'network', offset: [0.2, 1.25, -0.4] },
  { kind: 'printer', offset: [-1.2, -0.3, 0.5] },
  { kind: 'printer', offset: [0.95, -0.85, 0.2] },
  { kind: 'camera', offset: [-0.4, -1.15, -0.3] },
  { kind: 'camera', offset: [1.1, 0.45, 0.6] },
]

const kindColor: Record<Kind, number> = {
  network: COLORS.cobalt,
  printer: COLORS.teal,
  camera: COLORS.slate,
}

function makeGeometry(kind: Kind) {
  if (kind === 'network') return new THREE.BoxGeometry(0.22, 0.08, 0.16)
  if (kind === 'printer') return new THREE.BoxGeometry(0.18, 0.14, 0.16)
  return new THREE.SphereGeometry(0.075, 16, 12)
}

export function NetworkCanvas({ region }: { region: Region }) {
  const mountRef = useRef<HTMLDivElement>(null)
  const regionRef = useRef<Region>(region)
  const labelIn = useRef<HTMLSpanElement>(null)
  const labelUs = useRef<HTMLSpanElement>(null)

  regionRef.current = region

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)
    renderer.domElement.setAttribute('aria-hidden', 'true')

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100)
    camera.position.set(0, 0.4, 8)

    const world = new THREE.Group()
    scene.add(world)

    const disposables: { dispose: () => void }[] = []
    const track = <T extends { dispose: () => void }>(o: T) => {
      disposables.push(o)
      return o
    }

    const hubs = {
      india: new THREE.Vector3(-2.1, -0.2, 0),
      us: new THREE.Vector3(2.1, 0.25, -0.4),
    }

    type ClusterParts = {
      materials: THREE.MeshBasicMaterial[]
      lineMat: THREE.LineBasicMaterial
      ring: THREE.Mesh
      spokes: THREE.Vector3[][]
    }
    const clusters = {} as Record<Region, ClusterParts>

    const hubGeo = track(new THREE.SphereGeometry(0.2, 24, 16))
    const ringGeo = track(new THREE.RingGeometry(0.32, 0.36, 48))

    ;(['india', 'us'] as Region[]).forEach((key) => {
      const center = hubs[key]
      const group = new THREE.Group()
      group.position.copy(center)
      world.add(group)

      const hubMat = track(
        new THREE.MeshBasicMaterial({ color: COLORS.hub, transparent: true }),
      )
      group.add(new THREE.Mesh(hubGeo, hubMat))

      const ringMat = track(
        new THREE.MeshBasicMaterial({
          color: key === 'india' ? COLORS.teal : COLORS.cobalt,
          transparent: true,
          side: THREE.DoubleSide,
        }),
      )
      const ring = new THREE.Mesh(ringGeo, ringMat)
      group.add(ring)

      const lineMat = track(
        new THREE.LineBasicMaterial({ color: COLORS.slate, transparent: true }),
      )
      const materials = [hubMat, ringMat]
      const spokes: THREE.Vector3[][] = []

      satellites.forEach(({ kind, offset }) => {
        const mat = track(
          new THREE.MeshBasicMaterial({ color: kindColor[kind], transparent: true }),
        )
        materials.push(mat)
        const geo = track(makeGeometry(kind))
        const mesh = new THREE.Mesh(geo, mat)
        const pos = new THREE.Vector3(...offset)
        if (key === 'us') pos.x *= -1
        mesh.position.copy(pos)
        mesh.rotation.set(Math.random(), Math.random(), 0)
        group.add(mesh)

        const lineGeo = track(
          new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), pos]),
        )
        group.add(new THREE.Line(lineGeo, lineMat))
        spokes.push([center.clone(), center.clone().add(pos)])
      })

      clusters[key] = { materials, lineMat, ring, spokes }
    })

    const arc = new THREE.QuadraticBezierCurve3(
      hubs.india,
      new THREE.Vector3(0, 1.9, 0.6),
      hubs.us,
    )
    const arcGeo = track(new THREE.BufferGeometry().setFromPoints(arc.getPoints(64)))
    const arcMat = track(
      new THREE.LineDashedMaterial({
        color: COLORS.cobalt,
        dashSize: 0.12,
        gapSize: 0.08,
        transparent: true,
        opacity: 0.9,
      }),
    )
    const arcLine = new THREE.Line(arcGeo, arcMat)
    arcLine.computeLineDistances()
    world.add(arcLine)

    const pulseGeo = track(new THREE.SphereGeometry(0.035, 8, 8))
    const pulseMatA = track(new THREE.MeshBasicMaterial({ color: COLORS.cobalt }))
    const pulseMatB = track(new THREE.MeshBasicMaterial({ color: COLORS.teal }))
    const arcPulses = [0, 0.33, 0.66].map((t) => {
      const m = new THREE.Mesh(pulseGeo, pulseMatA)
      world.add(m)
      return { mesh: m, t }
    })
    const spokePulses = (['india', 'us'] as Region[]).flatMap((key) =>
      clusters[key].spokes.map((seg, i) => {
        const m = new THREE.Mesh(pulseGeo, pulseMatB)
        world.add(m)
        return { mesh: m, seg, t: i / 6, key }
      }),
    )

    const starGeo = track(new THREE.BufferGeometry())
    const starPos = new Float32Array(240 * 3)
    for (let i = 0; i < starPos.length; i += 3) {
      starPos[i] = (Math.random() - 0.5) * 14
      starPos[i + 1] = (Math.random() - 0.5) * 7
      starPos[i + 2] = -2 - Math.random() * 4
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3))
    const starMat = track(
      new THREE.PointsMaterial({ color: COLORS.line, size: 0.03 }),
    )
    scene.add(new THREE.Points(starGeo, starMat))

    const pointer = { x: 0, y: 0 }
    const onPointer = (e: PointerEvent) => {
      const r = mount.getBoundingClientRect()
      pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1
      pointer.y = ((e.clientY - r.top) / r.height) * 2 - 1
    }
    window.addEventListener('pointermove', onPointer, { passive: true })

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = mount
      if (!w || !h) return
      renderer.setSize(w, h, false)
      renderer.domElement.style.width = '100%'
      renderer.domElement.style.height = '100%'
      camera.aspect = w / h
      camera.position.z = w < 640 ? 10.5 : 8
      camera.updateProjectionMatrix()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(mount)
    resize()

    let visible = true
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    io.observe(mount)

    const projected = new THREE.Vector3()
    const placeLabel = (el: HTMLSpanElement | null, v: THREE.Vector3) => {
      if (!el) return
      projected.copy(v).applyMatrix4(world.matrixWorld).project(camera)
      const x = (projected.x * 0.5 + 0.5) * mount.clientWidth
      const y = (-projected.y * 0.5 + 0.5) * mount.clientHeight
      el.style.transform = `translate(${x}px, ${y + 26}px) translate(-50%, 0)`
    }

    const clock = new THREE.Clock()
    let raf = 0
    const tick = () => {
      raf = requestAnimationFrame(tick)
      if (!visible || document.hidden) return
      const dt = Math.min(clock.getDelta(), 0.05)
      const speed = reduceMotion ? 0 : 1

      world.rotation.y += (pointer.x * 0.25 - world.rotation.y) * 0.05
      world.rotation.x += (pointer.y * 0.12 - world.rotation.x) * 0.05

      const active = regionRef.current
      ;(['india', 'us'] as Region[]).forEach((key) => {
        const c = clusters[key]
        const target = key === active ? 1 : 0.28
        c.materials.forEach((m) => {
          m.opacity += (target - m.opacity) * 0.08
        })
        c.lineMat.opacity += (target * 0.7 - c.lineMat.opacity) * 0.08
        const s = key === active ? 1 + Math.sin(clock.elapsedTime * 2.4) * 0.08 : 1
        c.ring.scale.setScalar(s)
        c.ring.lookAt(camera.position)
      })

      arcPulses.forEach((p) => {
        p.t = (p.t + dt * 0.18 * speed) % 1
        const dir = active === 'us' ? p.t : 1 - p.t
        p.mesh.position.copy(arc.getPoint(dir))
      })
      spokePulses.forEach((p) => {
        p.t = (p.t + dt * 0.45 * speed) % 1
        p.mesh.position.lerpVectors(p.seg[0], p.seg[1], p.t)
        p.mesh.visible = p.key === active
      })

      renderer.render(scene, camera)
      placeLabel(labelIn.current, hubs.india)
      placeLabel(labelUs.current, hubs.us)
    }
    tick()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onPointer)
      ro.disconnect()
      io.disconnect()
      disposables.forEach((d) => d.dispose())
      renderer.dispose()
      mount.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <div ref={mountRef} className="relative h-full w-full">
      <span
        ref={labelIn}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 whitespace-nowrap rounded border border-ink-border bg-ink/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-ink-foreground"
      >
        IN · On-site + remote
      </span>
      <span
        ref={labelUs}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 whitespace-nowrap rounded border border-ink-border bg-ink/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-ink-foreground"
      >
        US · Remote-first
      </span>
    </div>
  )
}
