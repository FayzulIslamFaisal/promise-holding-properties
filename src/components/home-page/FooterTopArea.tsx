"use client";
import {
  Facebook,
  InstagramIcon,
  Linkedin,
  TwitterIcon,
  YoutubeIcon,
  Globe, // Fallback for tiktok or others
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import type { LucideIcon } from "lucide-react";
import { useSettings } from '@/providers/SettingsProvider';
import GoogleReviewButton from '@/components/common/GoogleReviewButton';

const FooterTopArea = () => {
    const settings = useSettings();
    
    interface SocialIcon {
        href: string;
        icon: LucideIcon;
        label: string;
        className?: string;
    }
    
    // Define all possible icons mapping
    const iconMapping: Record<string, LucideIcon> = {
        facebook: Facebook,
        twitter: TwitterIcon,
        linkedin: Linkedin,
        instagram: InstagramIcon,
        youtube: YoutubeIcon,
        tiktok: Globe, // Use Globe as fallback for Tiktok if no icon available
    };

    const socialIcons: SocialIcon[] = settings ? Object.entries(settings.social_settings)
        .filter(([, value]) => value !== null && value !== "")
        .map(([key, value]) => ({
            href: value as string,
            icon: iconMapping[key] || Globe,
            label: key.charAt(0).toUpperCase() + key.slice(1),
            className: "size-5 md:size-6"
        })) : [
            { href: '#', icon: Facebook, label: 'Facebook', className: "size-5 md:size-6" },
            { href: '#', icon: Linkedin, label: 'LinkedIn', className: "size-5 md:size-6" },
            { href: '#', icon: TwitterIcon, label: 'Twitter', className: "size-5 md:size-6" },
        ];

    return (
        <div className="px-4">
            <div className="container mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-6 border-b border-primary/25 pb-4 shadow-2xl">
                    {/* Logo Area */}
                    <div>
                        <Link href="/" className="inline-block relative w-[200px] h-[70px]">
                            <Image
                                src={settings?.logo_settings.site_logo || "/assets/images/Web-Logo.png"}
                                fill
                                alt={settings?.general_settings.site_name || "Promise Assets Logo"}
                                className="object-scale-down w-full h-full"
                            />
                        </Link>
                    </div>

                    {/* Google Review & Social Icons */}
                    <div className="flex items-center gap-4 sm:gap-6 justify-start md:justify-end flex-wrap">
                        {/* Google Review Button */}
                        <GoogleReviewButton variant="top-bar" />

                        <div className="flex items-center gap-3">
                            <span className="text-sm md:text-base font-semibold text-white">
                                Follow Us:
                            </span>
                            <div className="flex items-center gap-3">
                                {socialIcons.map((item, index) => {
                                    const IconComponent = item.icon;
                                    return (
                                        <Link
                                            key={index}
                                            href={item.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`Follow Promise Assets on ${item.label}`}
                                            className="bg-primary text-white 
                                            hover:bg-black hover:text-white 
                                            p-2 rounded-md border border-primary transition-all duration-300 
                                            shadow-md hover:shadow-[0_4px_15px_rgba(255,255,255,0.6)] 
                                            hover:-translate-y-1 transform hover:border-[var(--border-subtle)]"
                                        >
                                            <IconComponent className={item.className} aria-hidden="true" />
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FooterTopArea;
