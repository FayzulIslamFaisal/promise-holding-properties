"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import type { EnrichedService } from "./servicesData";

interface ServiceDetailDialogProps {
  service: EnrichedService | null;
  onClose: () => void;
  onDiscuss: (subject: string) => void;
}

export const ServiceDetailDialog = ({
  service,
  onClose,
  onDiscuss,
}: ServiceDetailDialogProps) => {
  useEffect(() => {
    if (!service) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-dialog-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 grid place-items-center bg-[#111]/75 p-4 backdrop-blur-[2px]"
    >
      <div className="relative w-full max-w-[560px] rounded-[12px] border border-[#e3e4de] bg-white p-[26px] text-[#222321] shadow-[0_20px_100px_rgba(0,0,0,0.33)] dark:border-[#44473f] dark:bg-[#20221f] dark:text-[#f5f4ee] sm:p-9">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-3 right-3 grid h-[34px] w-[34px] cursor-pointer place-items-center rounded-full border-0 bg-[#f7f7f4] text-[24px] leading-none text-[#222321] transition-colors hover:bg-[#e3e4de] dark:bg-[#292b27] dark:text-[#f5f4ee] dark:hover:bg-[#3a3d36]"
        >
          ×
        </button>

        <div className="grid h-[68px] w-[68px] place-items-center rounded-[8px] bg-[#353a33] p-[10px]">
          <Image
            src={service.icon}
            alt=""
            width={48}
            height={48}
            unoptimized
            className="h-full w-full object-contain"
          />
        </div>

        <p className="mt-4 mb-0 text-[12px] font-extrabold uppercase tracking-[0.145em] text-[#8b6c2e] dark:text-[#e0c580]">
          {service.category}
        </p>

        <h2
          id="service-dialog-title"
          className="my-4 text-[1.75rem] font-bold leading-[1.12] tracking-[-0.035em] sm:text-[2rem]"
        >
          {service.title}
        </h2>

        <p className="mb-5 text-[15px] leading-[1.6] text-[#626660] dark:text-[#c3c5bb]">
          {service.description}
        </p>

        <ul className="mb-6 list-disc space-y-[7px] pl-5 text-[15px] text-[#626660] dark:text-[#c3c5bb]">
          {service.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => onDiscuss(`Inquiry: ${service.title}`)}
          className="inline-flex min-h-[49px] cursor-pointer items-center justify-center rounded-[7px] border border-transparent bg-[#c3a45d] px-[21px] py-[14px] text-[14px] font-bold text-[#171713] transition-all hover:-translate-y-0.5 hover:bg-[#dec27c]"
        >
          Discuss This Service
        </button>
      </div>
    </div>
  );
};

interface ContactActionDialogProps {
  subject: string | null;
  phone: string;
  email: string;
  onClose: () => void;
}

export const ContactActionDialog = ({
  subject,
  phone,
  email,
  onClose,
}: ContactActionDialogProps) => {
  useEffect(() => {
    if (!subject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [subject, onClose]);

  if (!subject) return null;

  const cleanTel = phone.replace(/\s+/g, "");

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-dialog-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 grid place-items-center bg-[#111]/75 p-4 backdrop-blur-[2px]"
    >
      <div className="relative w-full max-w-[560px] rounded-[12px] border border-[#e3e4de] bg-white p-[26px] text-[#222321] shadow-[0_20px_100px_rgba(0,0,0,0.33)] dark:border-[#44473f] dark:bg-[#20221f] dark:text-[#f5f4ee] sm:p-9">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-3 right-3 grid h-[34px] w-[34px] cursor-pointer place-items-center rounded-full border-0 bg-[#f7f7f4] text-[24px] leading-none text-[#222321] transition-colors hover:bg-[#e3e4de] dark:bg-[#292b27] dark:text-[#f5f4ee] dark:hover:bg-[#3a3d36]"
        >
          ×
        </button>

        <p className="mb-[17px] flex items-center gap-[9px] text-[12px] font-extrabold uppercase tracking-[0.145em] text-[#8b6c2e] dark:text-[#e0c580]">
          <span aria-hidden="true" className="block h-[2px] w-[25px] bg-current" />
          <span>PROMISE ASSETS</span>
        </p>

        <h2
          id="contact-dialog-title"
          className="my-4 text-[1.75rem] font-bold leading-[1.12] tracking-[-0.035em] sm:text-[2rem]"
        >
          {subject}
        </h2>

        <p className="mb-5 text-[15px] leading-[1.6] text-[#626660] dark:text-[#c3c5bb]">
          Contact our team directly to discuss your requirements or arrange a visit.
        </p>

        <div className="grid gap-[10px]">
          <Link
            href="/contact"
            onClick={onClose}
            className="inline-flex min-h-[49px] items-center justify-center rounded-[7px] border border-transparent bg-[#c3a45d] px-[21px] py-[14px] text-[14px] font-bold text-[#171713] transition-all hover:-translate-y-0.5 hover:bg-[#dec27c]"
          >
            Open Contact Page
          </Link>
          <a
            href={`tel:${cleanTel}`}
            className="inline-flex min-h-[49px] items-center justify-center rounded-[7px] border border-[#e3e4de] bg-white px-[21px] py-[14px] text-[14px] font-bold text-[#222321] transition-all hover:-translate-y-0.5 dark:border-[#44473f] dark:bg-[#20221f] dark:text-[#f5f4ee]"
          >
            Call {phone}
          </a>
          <a
            href={`mailto:${email}?subject=${encodeURIComponent(subject)}`}
            className="inline-flex min-h-[49px] items-center justify-center rounded-[7px] border border-[#e3e4de] bg-white px-[21px] py-[14px] text-[14px] font-bold text-[#222321] transition-all hover:-translate-y-0.5 dark:border-[#44473f] dark:bg-[#20221f] dark:text-[#f5f4ee]"
          >
            Email Our Team
          </a>
        </div>
      </div>
    </div>
  );
};
