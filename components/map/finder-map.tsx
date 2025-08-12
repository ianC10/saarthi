"use client"

import { useEffect, useRef } from "react"
import type { Provider } from "@/lib/data"

type Props = {
  providers: Provider[]
  selectedId?: string | null
  cityCenter?: { lat: number; lng: number } | null
}

export default function FinderMap({ providers, selectedId = null, cityCenter = null }: Props) {
  const mapEl = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<any>(null) // L.Map
  const layerRef = useRef<any>(null) // L.LayerGroup
  const markersByIdRef = useRef<Record<string, any>>({})

  // init map once
  useEffect(() => {
    let cancelled = false
    ;(async () => {
      const L = await import("leaflet")
      if (cancelled || !mapEl.current) return

      // Create map (center on India initially)
      const map = L.map(mapEl.current, {
        center: [22.351, 78.0],
        zoom: 5,
        minZoom: 3,
        maxZoom: 19,
        zoomControl: true,
      })
      mapRef.current = map

      // OSM tiles
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
          'Map data © <a href="https://openstreetmap.org" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
      }).addTo(map)

      // Create layer group for markers
      const lg = L.layerGroup().addTo(map)
      layerRef.current = lg

      // Controls: Locate and Reset
      // Locate
      const locateBtn = L.control({ position: "topleft" })
      locateBtn.onAdd = () => {
        const btn = L.DomUtil.create("button", "btn-outline map-btn")
        btn.textContent = "Locate me"
        btn.setAttribute("type", "button")
        btn.onclick = () => {
          if (!navigator.geolocation) return
          navigator.geolocation.getCurrentPosition(
            (pos) => {
              const { latitude, longitude } = pos.coords
              map.flyTo([latitude, longitude], 13, { duration: 0.7 })
              L.circleMarker([latitude, longitude], {
                radius: 8,
                color: "#3ea1ff",
                weight: 2,
                fillColor: "#8ec5ff",
                fillOpacity: 0.6,
              })
                .addTo(map)
                .bindPopup("You are here")
                .openPopup()
            },
            () => {
              alert("Unable to access your location.")
            },
            { enableHighAccuracy: true, timeout: 5000 },
          )
        }
        return btn
      }
      locateBtn.addTo(map)

      // Reset
      const resetBtn = L.control({ position: "topleft" })
      resetBtn.onAdd = () => {
        const btn = L.DomUtil.create("button", "btn-secondary map-btn")
        btn.textContent = "Reset view"
        btn.setAttribute("type", "button")
        btn.onclick = () => {
          fitToProviders(providers)
        }
        return btn
      }
      resetBtn.addTo(map)

      // Render initial providers
      renderMarkers(providers)

      // Helper to render markers
      function renderMarkers(list: Provider[]) {
        lg.clearLayers()
        markersByIdRef.current = {}

        list.forEach((p) => {
          const color = p.type === "School" ? "#0b5cab" : p.type === "Therapist" ? "#0c7a43" : "#7a5600"
          const fill = p.type === "School" ? "#8ec5ff" : p.type === "Therapist" ? "#a7f3d0" : "#fde68a"

          const marker = L.circleMarker([p.lat, p.lng], {
            radius: 8,
            color,
            weight: 2,
            fillColor: fill,
            fillOpacity: 0.8,
          }).addTo(lg)

          marker.bindPopup(
            `<div style="font-weight:700;margin-bottom:4px">${escapeHtml(p.name)}</div>
             <div style="color:#475569">${p.type} • ${escapeHtml(p.city)}</div>
             <div style="margin-top:4px">Rating: ${p.rating.toFixed(1)}</div>`,
          )

          markersByIdRef.current[p.id] = marker
        })

        fitToProviders(list)
      }

      // Fit to visible providers
      function fitToProviders(list: Provider[]) {
        if (!list.length) {
          map.setView([22.351, 78], 5)
          return
        }
        const bounds = L.latLngBounds(list.map((p) => [p.lat, p.lng] as [number, number]))
        map.fitBounds(bounds.pad(0.25), { maxZoom: 13 })
      }

      // Update markers whenever providers prop changes
      const cleanup = () => {
        map.remove()
        mapRef.current = null
        layerRef.current = null
        markersByIdRef.current = {}
      }

      // Expose helpers on refs
      ;(FinderMap as any)._helpers = { renderMarkers, fitToProviders }

      return cleanup
    })()

    return () => {
      cancelled = true
      if (mapRef.current) {
        mapRef.current.remove()
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Update markers when providers change
  useEffect(() => {
    const helpers = (FinderMap as any)._helpers as
      | { renderMarkers: (list: Provider[]) => void; fitToProviders: (list: Provider[]) => void }
      | undefined
    if (!helpers) return
    helpers.renderMarkers(providers)
  }, [providers])

  // Fly to a selected provider and open popup
  useEffect(() => {
    if (!selectedId) return
    const map = mapRef.current
    const markers = markersByIdRef.current
    const marker = markers[selectedId]
    if (map && marker) {
      map.flyTo(marker.getLatLng(), 15, { duration: 0.6 })
      marker.openPopup()
      // add a pulse effect
      try {
        marker.setStyle({ radius: 10 })
        setTimeout(() => marker.setStyle({ radius: 8 }), 350)
      } catch {}
    }
  }, [selectedId])

  // Center to city if requested
  useEffect(() => {
    if (!cityCenter || !mapRef.current) return
    mapRef.current.flyTo([cityCenter.lat, cityCenter.lng], 11, { duration: 0.6 })
  }, [cityCenter])

  return <div ref={mapEl} className="map-root" role="img" aria-label="Interactive map" />
}

// Basic HTML escaper for popup content
function escapeHtml(s: string) {
  return s.replace(
    /[&<>"']/g,
    (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[m] as string,
  )
}
