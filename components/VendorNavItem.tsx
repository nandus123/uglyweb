"use client"

import { useState } from "react"
import { Users } from "lucide-react"
import VendorAuth from "./VendorAuth"

export default function VendorNavItem() {
  const [showAuth, setShowAuth] = useState(false)

  return (
    <>
      <button
        onClick={() => setShowAuth(true)}
        className="flex items-center gap-1 text-sm text-[#0072FF] hover:text-[#0058cc] transition-colors"
      >
        <Users size={16} className="opacity-70" />
        <span>Vendors</span>
      </button>

      <VendorAuth isOpen={showAuth} onClose={() => setShowAuth(false)} />
    </>
  )
}
