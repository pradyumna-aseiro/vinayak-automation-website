// Accountant opening (JD received 15 December 2026). Applications come by email to
// both addresses below; the homepage careers form reaches only info@. Reuses the
// privacy page's document layout.
import type { ReactNode } from "react";
import { Breadcrumbs, Button } from "@/components/ui";
import { site } from "@/lib/catalogue";
import { jsonLd, metadata as seo } from "@/lib/seo";
export const metadata = seo(
  "Accountant job in Secunderabad",
  "Vinayak Automation Products is hiring an accountant for its Secunderabad office: bookkeeping, GST returns, reconciliation and inventory in Tally Prime and Zoho Books. At least two years' experience, on-site.",
  "/careers/accountant",
);
const to = ["pratiksha@aseiro.in", site.email];
const apply = `mailto:${to.join(",")}?subject=${encodeURIComponent("Application: Accountant")}`;
// Google for Jobs. Facts only from this page: no salary, employment type or closing
// date were given, so they are left out (all optional).
const jobPosting = {
  "@context": "https://schema.org",
  "@type": "JobPosting",
  title: "Accountant",
  datePosted: "2026-12-15",
  description:
    "<p>We are looking for a diligent, detail-oriented accountant to manage our day-to-day financial operations: accurate financial records, regular internal audits and timely financial reporting and tax compliance.</p>" +
    "<p><strong>What you will do</strong></p><ul><li>Daily bookkeeping and data entry in our accounting software.</li><li>Internal audits reconciling bank statements, supplier and vendor ledgers, and inventory records.</li><li>GST compliance, including GSTR-2B and GSTR-3B returns, with invoices and credit notes documented and filed.</li><li>Maintain the inventory master with accurate stock values.</li><li>Help prepare regular financial reports for management.</li></ul>" +
    "<p><strong>What you need</strong></p><ul><li>At least two years of experience in finance and accounting.</li><li>Hands-on Tally Prime (or Tally ERP 9) and Zoho Books or a similar ERP, plus MS Excel.</li><li>On-site at our Secunderabad office every day.</li></ul>" +
    `<p>Email your CV to ${to.join(" and ")} with "Accountant" in the subject line.</p>`,
  hiringOrganization: {
    "@type": "Organization",
    "@id": site.url + "/#business",
    name: site.name,
    sameAs: site.url,
    logo: site.url + "/media/vap-lockup.png",
  },
  jobLocation: {
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      streetAddress: "No. 10-2-2/10, Meghana East End Apartment, West Marredpally",
      addressLocality: "Secunderabad",
      addressRegion: "Telangana",
      postalCode: "500026",
      addressCountry: "IN",
    },
  },
  directApply: false,
};
function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="privacy-section">
      <h2 id={id}>{title}</h2>
      {children}
    </section>
  );
}
// li is a flex row in this layout, so each item's text sits in one span.
const Item = ({ lead, children }: { lead: string; children: ReactNode }) => (
  <li>
    <span>
      <strong>{lead}:</strong> {children}
    </span>
  </li>
);
export default function Accountant() {
  return (
    <div className="container">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(jobPosting) }}
      />
      <Breadcrumbs
        items={[{ name: "Careers", href: "/#careers" }, { name: "Accountant" }]}
      />
      <section className="page-hero">
        <h1>Accountant</h1>
        <p className="lead">
          Secunderabad, Telangana. On-site, at least two years in finance and
          accounting.
        </p>
      </section>
      <div className="privacy-body">
        <Section id="summary" title="The role">
          <p>
            We are looking for a diligent, detail-oriented accountant to manage
            our day-to-day financial operations. You will keep accurate
            financial records, carry out regular internal audits and look after
            the integrity of our company accounts, supporting management with
            timely financial reporting and tax compliance.
          </p>
        </Section>
        <Section id="responsibilities" title="What you will do">
          <ul>
            <Item lead="Bookkeeping and data entry">
              Manage daily data entry in our accounting software, with every
              transaction posted accurately and on time.
            </Item>
            <Item lead="Internal audit and reconciliation">
              Run regular internal audits to reconcile bank statements,
              supplier and vendor ledgers, and inventory records. Find and
              resolve differences between financial statements and the books.
            </Item>
            <Item lead="Tax compliance">
              Manage GST compliance, including returns (GSTR-2B, GSTR-3B and
              others), and keep every invoice and credit note properly
              documented and filed.
            </Item>
            <Item lead="Inventory">
              Maintain the inventory master, with items correctly categorised
              and stock values accurate.
            </Item>
            <Item lead="Reporting">
              Help prepare regular financial reports for management decisions.
            </Item>
          </ul>
        </Section>
        <Section id="requirements" title="What you need">
          <ul>
            <Item lead="Experience">
              At least two years of proven experience in finance and
              accounting.
            </Item>
            <Item lead="Software">
              Hands-on experience with Tally Prime (or Tally ERP 9) and Zoho
              Books or a similar ERP is essential, along with MS Excel for
              reconciliation and reporting.
            </Item>
            <Item lead="Analytical skills">
              A sharp eye for errors in transaction logs, bank entries and GST
              filings.
            </Item>
            <Item lead="Work mode">
              On-site. You must be able to work from our Secunderabad office
              every day.
            </Item>
            <Item lead="Soft skills">
              Integrity, attention to detail and the ability to explain
              financial findings clearly to management.
            </Item>
          </ul>
        </Section>
        <Section id="apply" title="How to apply">
          <p>
            Email your CV or resume to{" "}
            <a href={"mailto:" + to[0]} className="inline-link">
              {to[0]}
            </a>{" "}
            and{" "}
            <a href={"mailto:" + to[1]} className="inline-link">
              {to[1]}
            </a>
            , with &ldquo;Accountant&rdquo; in the subject line.
          </p>
          <p>
            <Button href={apply}>Email your CV</Button>
          </p>
        </Section>
      </div>
    </div>
  );
}
