"use client"

import { useEffect, useRef } from "react"

export default function GoogleMap() {
  const mapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Cargar el script de Google Maps
    const script = document.createElement("script")
    script.src = `https://maps.googleapis.com/maps/api/js?key=TU_API_KEY&callback=initMap`
    script.async = true
    script.defer = true

    // Definir la función de inicialización
    window.initMap = () => {
      if (mapRef.current) {
        const map = new google.maps.Map(mapRef.current, {
          center: { lat: 27.9506, lng: -82.4572 }, // Coordenadas de Tampa, FL
          zoom: 15,
        })

        new google.maps.Marker({
          position: { lat: 27.9506, lng: -82.4572 },
          map,
          title: "Ugly Content Studio",
        })
      }
    }

    document.head.appendChild(script)

    return () => {
      document.head.removeChild(script)
      delete window.initMap
    }
  }, [])

  return <div ref={mapRef} style={{ width: "100%", height: "300px", borderRadius: "8px" }} className="shadow-md"></div>
}
