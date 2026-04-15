import { Footer } from "@/components/Footer";
import { Lock, Eye, Database, UserCheck, Globe, Phone } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <div>
      {/* Page Header */}
      <div className="bg-foreground text-background py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs text-background/50 uppercase tracking-widest mb-2">Legal</p>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Lock size={28} className="text-accent" />
            Privacy Policy
          </h1>
          <p className="text-background/60 mt-3 text-sm max-w-2xl">
            Last updated: January 1, 2025 &nbsp;·&nbsp; This policy applies to all users of the Sangam Kirana Store
            website and services.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-10 text-sm text-foreground/80 leading-relaxed">

          {/* Intro */}
          <section>
            <p>
              Sangam Kirana Store ("we", "us", "our") respects your privacy and is committed to protecting your
              personal data. This Privacy Policy explains how we collect, use, store, and share your information
              when you visit our website or place an order with us. It is drafted in compliance with applicable
              Indian laws, including the <strong>Information Technology Act, 2000</strong>, the{" "}
              <strong>Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal
              Data or Information) Rules, 2011</strong> ("SPDI Rules"), and the{" "}
              <strong>Digital Personal Data Protection Act, 2023</strong> ("DPDPA").
            </p>
          </section>

          {/* 1. Who We Are */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <UserCheck size={18} className="text-primary shrink-0" />
              <h2 className="text-lg font-semibold text-foreground">1. Data Fiduciary — Who We Are</h2>
            </div>
            <p className="mb-3">
              Under the Digital Personal Data Protection Act, 2023, Sangam Kirana Store is the{" "}
              <strong>Data Fiduciary</strong> — the entity that determines the purpose and means of processing your
              personal data.
            </p>
            <ul className="space-y-1">
              <li><span className="font-medium">Business Name:</span> Sangam Kirana Store</li>
              <li><span className="font-medium">Address:</span> 45, Gandhi Nagar, Main Bazaar, Jaipur, Rajasthan – 302001</li>
              <li><span className="font-medium">Email:</span> hello@sangamkirana.in</li>
              <li><span className="font-medium">Phone:</span> +91 98765 43210</li>
            </ul>
          </section>

          {/* 2. What We Collect */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <Database size={18} className="text-primary shrink-0" />
              <h2 className="text-lg font-semibold text-foreground">2. Personal Data We Collect</h2>
            </div>
            <p className="mb-4">
              We collect only the minimum personal data necessary to provide our services ("purpose limitation"
              principle under DPDPA, 2023):
            </p>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-foreground mb-2">Data You Provide Directly</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong>Identity Data:</strong> Full name</li>
                  <li><strong>Contact Data:</strong> Email address, phone number, delivery address</li>
                  <li><strong>Transaction Data:</strong> Order details, items purchased, payment method chosen</li>
                  <li><strong>Payment Data:</strong> For online payments — card type and last 4 digits only (full card details are processed by our payment gateway and never stored by us)</li>
                  <li><strong>Communications:</strong> Messages or queries you send us via email or phone</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Data Collected Automatically</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong>Technical Data:</strong> IP address, browser type and version, device type, operating system</li>
                  <li><strong>Usage Data:</strong> Pages visited, time spent, referring URLs, clicks</li>
                  <li><strong>Cookie Data:</strong> Session identifiers and preference cookies (see Section 8)</li>
                </ul>
              </div>
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl">
                <p className="text-xs font-semibold text-amber-800 uppercase tracking-wider mb-1">
                  Sensitive Personal Data (SPDI Rules, 2011)
                </p>
                <p className="text-sm text-amber-900">
                  We do <strong>not</strong> collect sensitive personal data as defined under the SPDI Rules, 2011
                  (such as passwords, financial information beyond what is necessary for payment, health data,
                  biometric data, or sexual orientation). If this changes, we will update this policy and seek
                  explicit consent.
                </p>
              </div>
            </div>
          </section>

          {/* 3. Legal Basis */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <Eye size={18} className="text-primary shrink-0" />
              <h2 className="text-lg font-semibold text-foreground">3. Legal Basis for Processing (DPDPA, 2023)</h2>
            </div>
            <p className="mb-4">
              Under the Digital Personal Data Protection Act, 2023, we process your personal data on the following
              lawful grounds:
            </p>
            <div className="space-y-3">
              {[
                {
                  basis: "Consent (Section 6, DPDPA 2023)",
                  use: "When you voluntarily provide your data to place an order or contact us. You may withdraw consent at any time (see Section 9).",
                },
                {
                  basis: "Contractual Necessity",
                  use: "Processing your name, address, and contact details is necessary to fulfil your order and deliver products to you.",
                },
                {
                  basis: "Legal Obligation",
                  use: "We may process and retain data to comply with tax laws (GST Act), consumer protection laws, and FSSAI record-keeping requirements.",
                },
                {
                  basis: "Legitimate Interests",
                  use: "Fraud prevention, website security, and improving our services — provided these interests are not overridden by your rights.",
                },
              ].map(({ basis, use }) => (
                <div key={basis} className="p-4 bg-card border border-card-border rounded-xl">
                  <p className="font-semibold text-foreground text-sm">{basis}</p>
                  <p className="text-xs text-muted-foreground mt-1">{use}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 4. How We Use Data */}
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">4. How We Use Your Personal Data</h2>
            <p className="mb-3">We use your data strictly for the following purposes:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Processing and fulfilling your orders, including delivery coordination.</li>
              <li>Sending order confirmations, delivery updates, and customer support communications.</li>
              <li>Processing payments and preventing fraudulent transactions.</li>
              <li>Complying with legal obligations under GST, Consumer Protection Act, and FSSAI regulations.</li>
              <li>Improving our website, products, and services based on aggregated, anonymised usage data.</li>
              <li>Responding to your queries, complaints, or feedback.</li>
              <li>Sending promotional communications — <strong>only with your explicit consent</strong>, and you may opt out at any time.</li>
            </ul>
            <p className="mt-3 text-xs text-muted-foreground">
              We do <strong>not</strong> use your data for automated decision-making or profiling that produces
              legal or similarly significant effects on you.
            </p>
          </section>

          {/* 5. Data Sharing */}
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">5. Data Sharing &amp; Disclosure</h2>
            <p className="mb-4">
              We do <strong>not sell, rent, or trade</strong> your personal data. We may share it only in the
              following limited circumstances:
            </p>
            <div className="space-y-3">
              {[
                {
                  party: "Payment Gateway Providers",
                  detail: "To process online payments securely. They are bound by PCI-DSS standards and their own privacy policies.",
                },
                {
                  party: "Delivery Partners",
                  detail: "Your name, address, and phone number are shared with delivery personnel solely to complete your order.",
                },
                {
                  party: "Government &amp; Regulatory Authorities",
                  detail: "When required by law — e.g., FSSAI inspections, tax authorities (GST), or court orders under the IT Act, 2000.",
                },
                {
                  party: "IT Service Providers",
                  detail: "Hosting, analytics, and technical support providers who process data on our behalf under strict data processing agreements.",
                },
              ].map(({ party, detail }) => (
                <div key={party} className="flex gap-3 p-4 bg-card border border-card-border rounded-xl">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground text-sm" dangerouslySetInnerHTML={{ __html: party }} />
                    <p className="text-xs text-muted-foreground mt-1">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 6. Data Retention */}
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">6. Data Retention</h2>
            <p className="mb-3">
              We retain your personal data only for as long as necessary for the purposes it was collected, or as
              required by law:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
                <thead className="bg-muted">
                  <tr>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase">Data Type</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase">Retention Period</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase">Legal Basis</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {[
                    ["Order &amp; transaction records", "7 years", "GST Act, 2017 — Section 36"],
                    ["Customer contact details", "3 years from last interaction", "DPDPA, 2023 — storage limitation"],
                    ["FSSAI purchase/sale records", "2 years", "FSS Act, 2006 — Regulation 2.1.13"],
                    ["Payment records", "5 years", "RBI guidelines &amp; IT Act, 2000"],
                    ["Website usage logs", "90 days", "Security &amp; fraud prevention"],
                    ["Marketing consent records", "Until consent withdrawn + 1 year", "DPDPA, 2023 — Section 6"],
                  ].map(([type, period, basis]) => (
                    <tr key={type} className="hover:bg-muted/30">
                      <td className="px-4 py-3" dangerouslySetInnerHTML={{ __html: type as string }} />
                      <td className="px-4 py-3 font-medium">{period}</td>
                      <td className="px-4 py-3 text-muted-foreground text-xs" dangerouslySetInnerHTML={{ __html: basis as string }} />
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 7. Data Security */}
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">7. Data Security</h2>
            <p className="mb-3">
              We implement reasonable security practices as required under{" "}
              <strong>Rule 8 of the SPDI Rules, 2011</strong> and the DPDPA, 2023, including:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>HTTPS/TLS encryption for all data transmitted between your browser and our website.</li>
              <li>Access controls ensuring only authorised personnel can access personal data.</li>
              <li>Regular security reviews of our systems and third-party service providers.</li>
              <li>No storage of full payment card numbers on our servers.</li>
              <li>Prompt notification to affected users and relevant authorities in the event of a data breach, as required under DPDPA, 2023.</li>
            </ul>
            <p className="mt-3 text-xs text-muted-foreground">
              While we take all reasonable precautions, no method of transmission over the internet is 100% secure.
              We encourage you to use strong passwords and keep your account credentials confidential.
            </p>
          </section>

          {/* 8. Cookies */}
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">8. Cookies &amp; Tracking Technologies</h2>
            <p className="mb-3">We use the following types of cookies:</p>
            <div className="space-y-3">
              {[
                { type: "Essential Cookies", desc: "Required for the website to function (e.g., shopping cart, session management). Cannot be disabled.", canOpt: false },
                { type: "Analytics Cookies", desc: "Help us understand how visitors use our site (e.g., pages visited, time spent). Data is aggregated and anonymised.", canOpt: true },
                { type: "Preference Cookies", desc: "Remember your settings and preferences for a better experience.", canOpt: true },
              ].map(({ type, desc, canOpt }) => (
                <div key={type} className="flex gap-3 p-4 bg-card border border-card-border rounded-xl">
                  <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${canOpt ? "bg-amber-400" : "bg-primary"}`} />
                  <div>
                    <p className="font-semibold text-foreground text-sm">{type} {!canOpt && <span className="text-xs text-muted-foreground font-normal">(Required)</span>}</p>
                    <p className="text-xs text-muted-foreground mt-1">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              You can control cookies through your browser settings. Disabling non-essential cookies will not affect
              your ability to place orders.
            </p>
          </section>

          {/* 9. Your Rights */}
          <section className="bg-primary/5 border border-primary/20 rounded-xl p-6">
            <div className="flex items-start gap-3 mb-4">
              <UserCheck size={20} className="text-primary mt-0.5 shrink-0" />
              <div>
                <h2 className="text-lg font-semibold text-foreground">9. Your Rights as a Data Principal</h2>
                <p className="text-xs text-muted-foreground mt-0.5">Under the Digital Personal Data Protection Act, 2023 (Sections 11–14)</p>
              </div>
            </div>
            <div className="space-y-3">
              {[
                { right: "Right to Access (Section 11)", desc: "Request a summary of your personal data we hold and how it is being processed." },
                { right: "Right to Correction &amp; Erasure (Section 12)", desc: "Request correction of inaccurate data or erasure of data that is no longer necessary, subject to legal retention requirements." },
                { right: "Right to Grievance Redressal (Section 13)", desc: "Lodge a complaint with our Grievance Officer. If unresolved within 30 days, you may approach the Data Protection Board of India." },
                { right: "Right to Nominate (Section 14)", desc: "Nominate another individual to exercise your rights in the event of your death or incapacity." },
                { right: "Right to Withdraw Consent", desc: "Withdraw consent for processing at any time. Withdrawal does not affect the lawfulness of processing before withdrawal." },
              ].map(({ right, desc }) => (
                <div key={right} className="p-3 bg-white/60 border border-primary/10 rounded-lg">
                  <p className="font-semibold text-foreground text-sm" dangerouslySetInnerHTML={{ __html: right }} />
                  <p className="text-xs text-muted-foreground mt-1">{desc}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              To exercise any of these rights, contact our Grievance Officer at{" "}
              <strong>hello@sangamkirana.in</strong> or call <strong>+91 98765 43210</strong>. We will respond
              within <strong>30 days</strong> as required under DPDPA, 2023.
            </p>
          </section>

          {/* 10. Cross-Border */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <Globe size={18} className="text-primary shrink-0" />
              <h2 className="text-lg font-semibold text-foreground">10. Cross-Border Data Transfers</h2>
            </div>
            <p>
              We primarily store and process your data within India. If any data is transferred outside India (e.g.,
              through cloud service providers), such transfers will comply with the provisions of the{" "}
              <strong>Digital Personal Data Protection Act, 2023</strong> and any rules notified by the Central
              Government regarding permissible cross-border data transfers.
            </p>
          </section>

          {/* 11. Children */}
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">11. Children's Privacy (DPDPA, 2023 — Section 9)</h2>
            <p>
              Our services are not directed at children under the age of 18. We do not knowingly collect personal
              data from minors. Under Section 9 of the DPDPA, 2023, processing of personal data of children
              requires verifiable parental consent. If you believe we have inadvertently collected data from a
              minor, please contact us immediately and we will delete it promptly.
            </p>
          </section>

          {/* 12. Grievance Officer */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <Phone size={18} className="text-primary shrink-0" />
              <h2 className="text-lg font-semibold text-foreground">12. Grievance Officer</h2>
            </div>
            <p className="mb-4">
              As required under <strong>Rule 5(9) of the SPDI Rules, 2011</strong> and the DPDPA, 2023, we have
              designated a Grievance Officer to address privacy-related complaints:
            </p>
            <div className="p-5 bg-card border border-card-border rounded-xl">
              <p className="font-semibold text-foreground mb-3">Grievance Officer — Sangam Kirana Store</p>
              <ul className="space-y-1 text-sm">
                <li><span className="font-medium">Name:</span> Store Manager, Sangam Kirana Store</li>
                <li><span className="font-medium">Address:</span> Barkidandi, Nanakmatta, Udham Singh Nagar, Uttarakhand – 262311</li>
                <li><span className="font-medium">Email:</span> 13shyam12341235@gmail.com</li>
                <li><span className="font-medium">Phone:</span> +91 79067 32421</li>
                <li><span className="font-medium">Response Time:</span> Within 30 days of receipt of complaint</li>
              </ul>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              If your grievance is not resolved to your satisfaction, you may escalate it to the{" "}
              <strong>Data Protection Board of India</strong> once it is constituted under the DPDPA, 2023, or
              approach the appropriate consumer forum under the Consumer Protection Act, 2019.
            </p>
          </section>

          {/* 13. Changes */}
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">13. Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time to reflect changes in our practices or applicable
              law. The updated version will be posted on this page with a revised "Last updated" date. For material
              changes, we will notify you via email or a prominent notice on our website. Continued use of our
              services after the effective date constitutes acceptance of the updated policy.
            </p>
          </section>

          {/* Governing Law */}
          <section className="border-t border-border pt-8">
            <h2 className="text-lg font-semibold text-foreground mb-3">14. Governing Law &amp; Jurisdiction</h2>
            <p>
              This Privacy Policy is governed by the laws of India. Any disputes arising out of or in connection
              with this policy shall be subject to the exclusive jurisdiction of the courts in Jaipur, Rajasthan.
              The applicable laws include but are not limited to:
            </p>
            <ul className="mt-3 list-disc pl-5 space-y-1 text-xs text-muted-foreground">
              <li>Information Technology Act, 2000 &amp; IT (Amendment) Act, 2008</li>
              <li>IT (Reasonable Security Practices and Procedures and SPDI) Rules, 2011</li>
              <li>Digital Personal Data Protection Act, 2023</li>
              <li>Consumer Protection Act, 2019</li>
              <li>Indian Contract Act, 1872</li>
            </ul>
          </section>

        </div>
      </div>

      <Footer />
    </div>
  );
}
