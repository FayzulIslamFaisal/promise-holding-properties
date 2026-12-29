import type { Metadata } from "next";
import ContactWrapper from "@/components/contact/ContactWrapper";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact Promise Assets Limited",
  description:
    "Contact Promise Assets Limited in Kallyanpur, Dhaka for project consultations, plot details, land partnerships, or to book a site visit.",
  path: "/contact",
  image: "/assets/images/banners/Contact.png",
});

const ContactPage = () => {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ])}
      />
      <ContactWrapper />
    </>
  );
};

export default ContactPage;
