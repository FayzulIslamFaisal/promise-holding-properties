import Image from "next/image";
import type { Metadata } from "next";
import { Home, MapPin, Sparkles, Trees, Waves } from "lucide-react";
import TrustStrip, { TrustStripItem } from "../common/TrustStrip";
import { buildMetadata } from "@/lib/seo";

export const PROMISE_RESORT_SLUG = "the-promise-resort-44891";

export function getPromiseResortMetadata(
  path = `/project/${PROMISE_RESORT_SLUG}`
): Metadata {
  return buildMetadata({
    title: "The Promise Hotel & Resort | Cox's Bazar",
    description:
      "The Promise Hotel & Resort in Inani Marine Drive, Cox's Bazar—an integrated 125-Bigha coastal hospitality & leisure development by Promise Assets Limited.",
    path,
    image: "/assets/images/projects/promise-resort-hero.jpg",
  });
}

export const PROMISE_RESORT_METADATA: Metadata = getPromiseResortMetadata();

const RESORT_METRICS = [
  {
    label: "Total Land Area",
    value: "125",
    unit: "Bigha",
    sub: "Approx. 2,500 Katha",
  },
  {
    label: "Planned Construction Area",
    value: "1.73M",
    unit: "sq ft",
    sub: "Approx. 1,733,300 sq ft",
  },
  {
    label: "Construction Allocation",
    value: "35",
    unit: "%",
    sub: "Planned development zone",
  },
  {
    label: "Green & Water Area",
    value: "65",
    unit: "%",
    sub: "Landscaping & water features",
  },
];

const RESORT_AMENITIES = [
  "5-Star Hotel · 150 Keys",
  "90–110 Luxury Villas",
  "Convention & Wedding Venue",
  "Signature Aquarium",
  "Water & Theme Parks",
  "Wellness & Recreation",
  "Shopping & Dining",
  "Beachfront Experiences",
];

const RESORT_HIGHLIGHTS: TrustStripItem[] = [
  {
    label: "Coastal Hospitality",
    icon: Waves,
  },
  {
    label: "Luxury Accommodation",
    icon: Home,
  },
  {
    label: "Leisure & Entertainment",
    icon: Sparkles,
  },
  {
    label: "Nature & Wellness",
    icon: Trees,
  },
];

const PromiseResortDetails = () => {
  return (
    <div className="w-full">
      {/* Hero Banner */}
      <section className="relative grid h-[300px] place-items-center overflow-hidden bg-[#2c3c38] px-5 text-center text-white isolate md:h-[340px]">
        <Image
          src="/assets/images/projects/promise-resort-hero.jpg"
          alt="The Promise Resort original master plan"
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-[center_49%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#101a1b75,#18170f56,#101a1b75)]"
        />
        <div className="relative z-10 max-w-4xl">
          <h1 className="m-0 mb-[15px] text-[clamp(34px,4.4vw,61px)] font-extrabold leading-[1.1] tracking-[-1px] [text-shadow:0_2px_18px_rgba(0,0,0,0.33)] md:tracking-[-1.7px]">
            The Promise Hotel &amp; Resort
          </h1>
          <p className="m-0 mb-5 text-[11px] font-semibold uppercase leading-[1.7] tracking-[1.8px] md:text-[14px] md:leading-normal md:tracking-[3px]">
            A coastal hospitality &amp; leisure destination in Inani, Cox&rsquo;s Bazar
          </p>
          <small className="inline-flex items-center gap-2 text-[11px] tracking-[0.3px] md:text-[13px]">
            <span aria-hidden="true" className="h-px w-5 bg-[#e1bd71] md:w-[35px]" />
            <span>A Project by Promise Assets Limited</span>
            <span aria-hidden="true" className="h-px w-5 bg-[#e1bd71] md:w-[35px]" />
          </small>
        </div>
      </section>

      {/* Main Resort Overview */}
      <section className="bg-white px-4 py-[30px] pb-10 text-[#202323] transition-colors dark:bg-[#161a18] dark:text-[#f0efeb] md:py-[54px] md:pb-[62px]">
        <div className="container mx-auto grid grid-cols-1 items-center gap-[25px] md:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] md:gap-[27px] lg:gap-[46px]">
          <figure className="relative m-0 aspect-[1.18] overflow-hidden rounded-[12px] bg-[#283b38] shadow-[0_15px_36px_rgba(27,40,28,0.125)] isolate md:aspect-auto md:h-full md:min-h-[480px] lg:min-h-[540px]">
            <Image
              src="/assets/images/projects/promise-resort-masterplan.jpg"
              alt="Original architectural masterplan visualization of The Promise Hotel & Resort"
              fill
              sizes="(max-width: 768px) 100vw, 52vw"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,#081713cc_0%,#12201b2a_31%,transparent_50%)]"
            />
            <figcaption className="absolute right-[18px] bottom-[19px] left-[18px] z-10 flex items-end justify-between gap-[15px] text-white md:right-[26px] md:bottom-6 md:left-[26px]">
              <div>
                <strong className="block text-[16px] leading-[1.3] md:text-[19px]">
                  The Promise Hotel &amp; Resort
                </strong>
                <small className="text-[12px] text-[#f3f0e8]">
                  Conceptual masterplan visualization
                </small>
              </div>
            </figcaption>
          </figure>

          <article>
            <p className="m-0 mb-[14px] flex items-center gap-2 text-[13px] font-semibold text-[#8c6b32] dark:text-[#dabb79]">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Inani Marine Drive, Cox&rsquo;s Bazar</span>
            </p>

            <h2 className="m-0 mb-[10px] text-[28px] font-extrabold leading-[1.14] tracking-[-1.1px] text-[#252722] dark:text-[#f5f1e9] md:text-[30px] lg:text-[34px]">
              Project <span className="text-[#b28a3d] dark:text-[#dabb79]">Overview</span>
            </h2>

            <p className="m-0 mb-5 text-[14px] leading-[1.65] text-[#626661] dark:text-[#c5c9c1]">
              An integrated coastal hospitality and leisure development by Promise Assets Limited,
              planned to bring luxury, nature and recreation together in one destination.
            </p>

            <dl className="mb-[18px] grid grid-cols-2 overflow-hidden rounded-[8px] border border-[#e5e0d5] bg-[#fbfaf7] dark:border-[#3c443c] dark:bg-[#242a25]">
              {RESORT_METRICS.map((metric, idx) => {
                const isLeftCol = idx % 2 === 0;
                const isTopRow = idx < 2;

                return (
                  <div
                    key={metric.label}
                    className={[
                      "min-w-0 px-3 py-[13px] md:px-4 md:py-[15px]",
                      isLeftCol ? "border-r border-[#e5e0d5] dark:border-[#3c443c]" : "",
                      isTopRow ? "border-b border-[#e5e0d5] dark:border-[#3c443c]" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    <dt className="m-0 mb-[5px] text-[11px] font-semibold text-[#74756e] dark:text-[#c5c9c1]">
                      {metric.label}
                    </dt>
                    <dd className="m-0 text-[19px] font-extrabold leading-[1.15] tracking-[-0.6px] text-[#272c27] dark:text-[#f5f1e9] min-[360px]:text-[21px] lg:text-[23px]">
                      {metric.value}{" "}
                      <small className="text-[12px] font-semibold tracking-normal text-[#92703a] dark:text-[#dabb79]">
                        {metric.unit}
                      </small>
                    </dd>
                    <dd className="m-0 mt-[5px] text-[11px] text-[#777c70] dark:text-[#c5c9c1]">
                      {metric.sub}
                    </dd>
                  </div>
                );
              })}
            </dl>

            <h3 className="m-0 mb-[10px] text-[14px] font-bold tracking-[0.1px]">
              Planned Facilities &amp; Amenities
            </h3>

            <ul className="m-0 mb-[22px] grid list-none grid-cols-1 gap-x-[13px] gap-y-2 p-0 min-[360px]:grid-cols-2">
              {RESORT_AMENITIES.map((amenity) => (
                <li
                  key={amenity}
                  className="flex items-baseline gap-2 text-[12.5px] leading-[1.45] text-[#474d46] dark:text-[#c5c9c1]"
                >
                  <span aria-hidden="true" className="font-extrabold text-[#b58d41]">
                    ✓
                  </span>
                  <span>{amenity}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col items-start gap-x-[14px] gap-y-[9px] md:flex-row md:flex-wrap md:items-center">
              <a
                href="https://thepromisehotelandresort.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-[14px] rounded-[7px] bg-[#bd9648] px-[21px] py-[14px] text-[14px] font-bold text-white shadow-[0_6px_18px_rgba(154,113,36,0.17)] transition-colors hover:bg-[#a8803c] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#bc943f] md:w-auto"
              >
                <span>View Project Details</span>
                <span aria-hidden="true">↗</span>
              </a>
              <span className="text-[11px] text-[#686a6b] dark:text-[#c7c8c4]">
                Official project website
              </span>
            </div>

            <p className="m-0 mt-3 text-[11px] leading-[1.5] text-[#797e75] dark:text-[#c5c9c1]">
              Indicative figures and amenities are based on the planned masterplan and are subject
              to final confirmation.
            </p>
          </article>
        </div>
      </section>

      {/* Resort Highlights / Trust Strip */}
      <TrustStrip items={RESORT_HIGHLIGHTS} />
    </div>
  );
};

export default PromiseResortDetails;
