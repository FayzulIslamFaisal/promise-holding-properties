"use client";
import Image from 'next/image'
import { AlignRight, X } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import NavMenuItem from './Nav-Menu-Item'
import MobileNavMenu from './Mobile-Nav-menu'
import ModeToggle from '../ModeToggle'
import { useSettings } from '@/providers/SettingsProvider'

const MainHeader = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const settings = useSettings()

  return (
    <>
    <div className="container mx-auto py-2.5 lg:py-3 relative opacity-100">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <div className="w-1/2 lg:w-[25%]">
          <Link href="/" aria-label="Promise Assets Home" className="inline-flex items-center">
            <Image
              src={settings?.logo_settings.site_logo || "/assets/images/Web-Logo.png"}
              width={160}
              height={58}
              priority
              alt={settings?.general_settings.site_name || "Promise Assets Ltd."}
              className="h-10 sm:h-11 lg:h-12 w-auto object-contain"
            />
          </Link>
        </div>

        {/* Desktop Nav */}
        <NavMenuItem />

        {/* Hamburger Mobile Menu Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <ModeToggle />
          <button
            type="button"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-lg text-primary hover:bg-primary/10 transition-colors cursor-pointer"
          >
            {isMobileMenuOpen ? <X size={26} /> : <AlignRight size={26} />}
          </button>
        </div>
      </div>
    </div>
    {/* Mobile Menu */}
    <MobileNavMenu onMobileMenuToggle={setIsMobileMenuOpen} isMobileMenuOpen={isMobileMenuOpen} />
    </>
  )
}

export default MainHeader
