"use client";
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { X, Calendar, ChevronRight, PhoneCall } from 'lucide-react';
import clsx from 'clsx';
import { useSiteVisitModal } from '@/providers/SiteVisitProvider';
import { useSettings } from '@/providers/SettingsProvider';
import { navLinks } from '@/data/navLinks';

interface MobileNavMenuProps {
  onMobileMenuToggle: (isOpen: boolean) => void;
  isMobileMenuOpen: boolean;
}

const MobileNavMenu = ({ onMobileMenuToggle, isMobileMenuOpen }: MobileNavMenuProps) => {
  const pathname = usePathname();
  const { openSiteVisitModal } = useSiteVisitModal();
  const settings = useSettings();
  const rawPhone = settings?.general_settings?.site_phone?.split('|')[0]?.trim();
  const phone = rawPhone && /\d/.test(rawPhone) ? rawPhone : '09647 444 444';

  const closeMenu = () => onMobileMenuToggle(false);

  return (
    <div
      aria-hidden={!isMobileMenuOpen}
      className={clsx(
        "fixed inset-0 z-[100] lg:hidden transition-opacity duration-300 bg-black/60 backdrop-blur-xs",
        isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      )}
      onClick={closeMenu}
    >
      <div
        className={clsx(
          "bg-[var(--brand-dark)] w-[min(82vw,310px)] h-full border-r border-primary/25 shadow-2xl flex flex-col justify-between overflow-y-auto transition-transform duration-300 ease-out",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div>
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
            <Link href="/" onClick={closeMenu} className="inline-flex items-center">
              <Image
                src={settings?.logo_settings?.site_logo || "/assets/images/Web-Logo.png"}
                width={130}
                height={47}
                alt={settings?.general_settings?.site_name || "Promise Assets"}
                className="h-9 w-auto object-contain"
              />
            </Link>
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={closeMenu}
              className="p-2 rounded-lg text-white/75 hover:text-primary hover:bg-white/5 transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>

          {/* Nav Links */}
          <nav className="px-4 py-4 flex flex-col space-y-1">
            {navLinks.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.id}
                  href={item.path}
                  onClick={closeMenu}
                  className={clsx(
                    "flex items-center justify-between px-3.5 py-2.5 rounded-lg text-[15px] font-medium transition-colors",
                    isActive
                      ? "bg-primary/15 text-primary font-semibold border-l-2 border-primary"
                      : "text-white/85 hover:bg-white/5 hover:text-white"
                  )}
                >
                  <span>{item.label}</span>
                  <ChevronRight className={clsx("w-4 h-4", isActive ? "text-primary" : "text-white/35")} />
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom CTA & Contact */}
        <div className="p-5 border-t border-white/10 space-y-3">
          <button
            type="button"
            onClick={() => {
              closeMenu();
              openSiteVisitModal();
            }}
            className="w-full bg-primary hover:bg-primary/90 text-black font-semibold py-2.5 px-4 rounded-xl text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Site Visit</span>
          </button>

          <a
            href={`tel:${phone.replace(/\s+/g, '')}`}
            className="flex items-center justify-center gap-2 text-xs text-white/70 hover:text-primary transition-colors py-1"
          >
            <PhoneCall className="w-3.5 h-3.5 text-primary" />
            <span>{phone}</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default MobileNavMenu;
