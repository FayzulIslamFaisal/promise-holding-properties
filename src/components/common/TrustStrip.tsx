import type { ElementType } from "react";

export interface TrustStripItem {
  label: string;
  icon: ElementType;
}

interface TrustStripProps {
  items: TrustStripItem[];
}

const TrustStrip = ({ items }: TrustStripProps) => {
  return (
    <section className="border-t border-[#ebe6dc] bg-[#faf8f3] py-7 transition-colors dark:border-white/10 dark:bg-[var(--bg-body)]">
      <div className="mx-auto grid max-w-[1232px] grid-cols-2 gap-[10px] px-[18px] md:grid-cols-4 md:gap-4 md:px-8">
        {items.map(({ label, icon: Icon }) => (
          <div
            key={label}
            className="flex flex-col items-center justify-center gap-[13px] rounded-[9px] border border-[#e6dfd0] bg-white px-[9px] py-4 text-center text-[13px] font-semibold leading-[1.4] text-[#34332c] transition-colors hover:border-primary/60 dark:border-primary/20 dark:bg-[var(--brand-dark)] dark:text-white/90 dark:hover:border-primary/50 md:px-3 md:py-[22px] lg:flex-row lg:text-left"
          >
            <span
              aria-hidden="true"
              className="grid h-[39px] w-[39px] shrink-0 place-items-center rounded-full bg-primary text-white"
            >
              <Icon className="h-5 w-5" />
            </span>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrustStrip;
