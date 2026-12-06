
"use client";
import { useState } from 'react';
import {
  ChevronRight,
  MailCheck,
  MapPinCheck,
  PhoneCallIcon,
  SendHorizontalIcon,
  Loader2,
} from 'lucide-react';
import Link from 'next/link';
import { useSettings } from '@/providers/SettingsProvider';
import { toast } from 'sonner';
import { projectService } from '@/services';
import { GOOGLE_REVIEW_URL } from '@/components/common/GoogleReviewButton';

interface QuickLink {
  id: number;
  title: string;
  path: string;
}
interface CompanyLink {
  id: number;
  title: string;
  path: string;
}

const FooterWidgetArea = () => {
    const settings = useSettings();
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubscribe = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!email) {
        toast.error('Please enter your email address');
        return;
      }

      setIsLoading(true);
      try {
        const response = await projectService.subscribeNewsletter({ email });

        toast.success(response?.message || 'Successfully subscribed to the newsletter!');
        setEmail('');
      } catch (error: unknown) {
        const err = error as { message?: string };
        console.error('Newsletter subscription error:', err);
        toast.error(err?.message || 'Failed to subscribe to the newsletter.');
      } finally {
        setIsLoading(false);
      }
    };
    const quickLinks: QuickLink[] = [
      { id: 2, title: "Our Services", path: "/services" },
      { id: 3, title: "About Us", path: "/about" },
      { id: 7, title: "Insights", path: "/insights" },
      { id: 6, title: "Careers", path: "/career" },
      { id: 4, title: "Contact Us", path: "/contact" },
      { id: 5, title: "Review Us on Google", path: GOOGLE_REVIEW_URL },
    ],
    companyLinks: CompanyLink[] = [
       { 
        id: 1,
        title: "Privacy Policy", 
        path: "/privacy-policy" 
      },
      { 
        id: 2,
        title: "terms & conditions", 
        path: "/terms-conditions" 
      },
      { 
        id: 3,
        title: "Property For Buy", 
        path: "/project" 
      },
      { 
        id: 4,
        title: "Our Agents", 
        // path: "/agent-list" 
        path: "#" 
      },
    ]

  return (
    <div className="px-4 pt-6">
      <div className="container mx-auto  relative z-1">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-8 border-b border-primary/25 pb-8">
          {/* Company Info */}
          <div className="space-y-4">
            <p className="text-xl tracking-normal">
              Specializing in {settings?.general_settings.site_name || "Real Estate"}, properties & consultancy services
            </p>
            <div className="space-y-2">
              <p className="text-gray-300 flex items-start gap-2">
                <MapPinCheck className="size-5 mt-1 text-white" />
                <span>
                  {settings?.general_settings.site_address || "Khaja Super Market, 2nd to 7th Floor, Kallyanpur Bus Stop, Mirpur Road, Dhaka-1207."}
                </span>
              </p>
              <div className="text-gray-300 flex items-start gap-2">
                <PhoneCallIcon className="size-4 text-white mt-1 flex-shrink-0" />
                <div className="flex flex-col leading-tight">
                  {(() => {
                    const rawPhone = settings?.general_settings?.site_phone;
                    const phoneToDisplay = (rawPhone && rawPhone.toLowerCase() !== 'admin' && /\d/.test(rawPhone))
                      ? rawPhone
                      : "09647 444 444 | 01958 063 331";

                    return phoneToDisplay
                      .split('|')
                      .map((p) => p.trim())
                      .map((phone, idx) => (
                        <a key={idx} href={`tel:${phone.replace(/\s+/g, '')}`} className="hover:underline">
                          {phone}
                        </a>
                      ));
                  })()}
                </div>
              </div>
              <p className="text-gray-300 flex items-center gap-2">
                <MailCheck className="size-4 text-white" />
                <a href={`mailto:${settings?.general_settings?.site_email || "info@promiseassets.com"}`} className="hover:underline">
                  {settings?.general_settings?.site_email || "info@promiseassets.com"}
                </a>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              {quickLinks.map((item) => {
                const isExternal = item?.path.startsWith('http');
                return (
                  <li
                    key={item?.id}
                    className="hover:text-white transition-colors duration-300"
                  >
                    <Link
                      href={item?.path}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="flex items-center gap-1"
                    >
                      <ChevronRight className="size-4" />
                      {item?.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Company Links */}
          <div className="space-y-4">
            <h4 className="text-lg tracking-wider">Our Company</h4>
            <ul className="space-y-2 text-gray-400">
              {companyLinks.map((item) => (
                <li
                  key={item.id}
                  className="hover:text-white transition-colors duration-300 cursor-pointer flex items-center gap-1"
                >
                  <Link href={item.path} className="flex items-center gap-1">
                    <ChevronRight className="size-4" />
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="text-lg tracking-wider">Newsletter</h4>
            <p className="text-gray-400">
              Your Weekly Monthly Dose of Knowledge and Inspiration
            </p>

            <form onSubmit={handleSubscribe} className="flex flex-col space-y-2">
              <label htmlFor="email" className="text-gray-300">
                Your Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                  className="bg-gray-800 border border-gray-700 rounded px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-gray-100/25 w-full pr-12 transition duration-200 shadow-sm hover:shadow-md disabled:opacity-70"
                  placeholder="Enter your email"
                  required
                />
                <button
                  type="submit"
                  disabled={isLoading}
                  className="absolute top-1/2 -translate-y-1/2 right-0 bg-primary hover:bg-primary text-white h-full px-3 py-2 rounded-r transition duration-200 disabled:opacity-70 flex items-center justify-center"
                >
                  {isLoading ? (
                    <Loader2 className="size-4 inline-block animate-spin" />
                  ) : (
                    <SendHorizontalIcon className="size-4 inline-block" />
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FooterWidgetArea
