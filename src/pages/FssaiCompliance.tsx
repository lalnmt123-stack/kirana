import { Footer } from "@/components/Footer";
import { ShieldCheck, AlertTriangle, Info, BookOpen, Phone } from "lucide-react";

export default function FssaiCompliance() {
  return (
    <div>
      {/* Page Header */}
      <div className="bg-foreground text-background py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs text-background/50 uppercase tracking-widest mb-2">Regulatory Compliance</p>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <ShieldCheck size={30} className="text-accent" />
            FSSAI Compliance &amp; Food Safety
          </h1>
          <p className="text-background/60 mt-3 text-sm max-w-2xl">
            Sangam Kirana Store is committed to full compliance with the Food Safety and Standards Authority of India
            (FSSAI) regulations. This page outlines our obligations, your rights as a consumer, and how we uphold
            food safety standards.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-10 text-sm text-foreground/80 leading-relaxed">

          {/* FSSAI License */}
          <section className="bg-primary/5 border border-primary/20 rounded-xl p-6">
            <div className="flex items-start gap-3 mb-4">
              <ShieldCheck size={20} className="text-primary mt-0.5 shrink-0" />
              <div>
                <h2 className="text-lg font-semibold text-foreground">FSSAI License Details</h2>
                <p className="text-xs text-muted-foreground mt-0.5">As required under FSS Act, 2006 — Section 31</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="bg-white/60 rounded-lg p-4 border border-primary/10">
                <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">Business Name</p>
                <p className="font-semibold text-foreground">Sangam Kirana Store</p>
              </div>
              <div className="bg-white/60 rounded-lg p-4 border border-primary/10">
                <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">FSSAI License No.</p>
                <p className="font-semibold text-foreground font-mono">22626074000073</p>
                </div>
              <div className="bg-white/60 rounded-lg p-4 border border-primary/10">
                <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">License Type</p>
                <p className="font-semibold text-foreground">State License — Retail Food Business</p>
              </div>
              <div className="bg-white/60 rounded-lg p-4 border border-primary/10">
                <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">Issuing Authority</p>
                <p className="font-semibold text-foreground">FSSAI, Uttarakhand State Unit</p>
              </div>
              <div className="bg-white/60 rounded-lg p-4 border border-primary/10 sm:col-span-2">
                <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">Registered Address</p>
                <p className="font-semibold text-foreground">Barkidandi, Nanakmatta, Udham Singh Nagar, Uttarakhand – 262311</p>
              </div>
            </div>
          </section>

          {/* Governing Law */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <BookOpen size={18} className="text-primary shrink-0" />
              <h2 className="text-lg font-semibold text-foreground">Governing Legislation</h2>
            </div>
            <p className="mb-4">
              Our food business operations are governed by the following Indian laws and regulations:
            </p>
            <div className="space-y-3">
              {[
                {
                  title: "Food Safety and Standards Act, 2006 (FSS Act)",
                  desc: "The primary legislation establishing FSSAI and setting standards for food safety, labelling, and licensing of food businesses in India.",
                },
                {
                  title: "Food Safety and Standards (Licensing and Registration of Food Businesses) Regulations, 2011",
                  desc: "Mandates that all food business operators (FBOs) obtain a valid FSSAI license or registration before commencing operations.",
                },
                {
                  title: "Food Safety and Standards (Labelling and Display) Regulations, 2020",
                  desc: "Requires all packaged food products to display FSSAI license number, best-before date, nutritional information, allergen declarations, and country of origin.",
                },
                {
                  title: "Food Safety and Standards (Food Products Standards and Food Additives) Regulations, 2011",
                  desc: "Sets quality and safety standards for food products including permissible additives, contaminants, and microbiological limits.",
                },
                {
                  title: "Food Safety and Standards (Packaging) Regulations, 2018",
                  desc: "Governs materials used for food packaging to prevent contamination and ensure food-grade safety.",
                },
                {
                  title: "Legal Metrology Act, 2009 &amp; Legal Metrology (Packaged Commodities) Rules, 2011",
                  desc: "Requires all pre-packaged commodities to display net quantity, MRP (inclusive of all taxes), manufacturer details, and month/year of manufacture.",
                },
                {
                  title: "Consumer Protection Act, 2019",
                  desc: "Protects consumers against unfair trade practices, misleading advertisements, and defective goods. Establishes the right to seek redressal.",
                },
                {
                  title: "Prevention of Food Adulteration Act, 1954 (now subsumed under FSS Act)",
                  desc: "Prohibits the manufacture, sale, or storage of adulterated or misbranded food articles.",
                },
              ].map((law) => (
                <div key={law.title} className="flex gap-3 p-4 bg-card border border-card-border rounded-xl">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground text-sm" dangerouslySetInnerHTML={{ __html: law.title }} />
                    <p className="text-xs text-muted-foreground mt-1">{law.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Our Obligations */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <ShieldCheck size={18} className="text-primary shrink-0" />
              <h2 className="text-lg font-semibold text-foreground">Our Food Safety Obligations</h2>
            </div>
            <p className="mb-4">
              As a licensed Food Business Operator (FBO) under the FSS Act, 2006, Sangam Kirana Store is obligated to:
            </p>
            <ul className="space-y-2">
              {[
                "Ensure all food products sold are safe, wholesome, and fit for human consumption.",
                "Source products only from licensed/registered suppliers and manufacturers.",
                "Display the FSSAI license number prominently at our physical store and on this website.",
                "Maintain proper storage conditions — temperature, humidity, and hygiene — as prescribed for each food category.",
                "Ensure all packaged products carry valid FSSAI markings, batch numbers, and expiry dates before sale.",
                "Remove and destroy any expired, damaged, or recalled products immediately upon identification.",
                "Maintain records of food purchases, sales, and supplier details for a minimum of 2 years.",
                "Cooperate fully with FSSAI inspectors and provide access to premises, records, and samples on demand.",
                "Report any food safety incidents or product recalls to FSSAI within the prescribed timeframe.",
                "Ensure all food handlers are trained in basic food hygiene and safety practices.",
              ].map((item, i) => (
                <li key={i} className="flex gap-3 text-sm">
                  <span className="text-primary font-bold shrink-0">{i + 1}.</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Product Labelling */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <Info size={18} className="text-primary shrink-0" />
              <h2 className="text-lg font-semibold text-foreground">Product Labelling Requirements</h2>
            </div>
            <p className="mb-4">
              Under the FSS (Labelling and Display) Regulations, 2020, all packaged food products we sell must
              display the following information:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { label: "Product Name", desc: "Common or generic name of the food" },
                { label: "FSSAI Logo & Licence No.", desc: "Mandatory green/red dot + FSSAI number" },
                { label: "Net Quantity", desc: "Weight, volume, or count as applicable" },
                { label: "Ingredients List", desc: "In descending order of composition" },
                { label: "Nutritional Information", desc: "Per 100g/100ml serving" },
                { label: "Allergen Declaration", desc: "Bold/highlighted allergens per Schedule IX" },
                { label: "Best Before / Use By Date", desc: "Month and year of expiry" },
                { label: "Manufacturer Details", desc: "Name, address, and FSSAI licence number" },
                { label: "Country of Origin", desc: "For imported products" },
                { label: "MRP", desc: "Maximum Retail Price inclusive of all taxes" },
                { label: "Batch / Lot Number", desc: "For traceability and recall purposes" },
                { label: "Veg / Non-Veg Symbol", desc: "Green dot (veg) or brown dot (non-veg)" },
              ].map(({ label, desc }) => (
                <div key={label} className="flex gap-3 p-3 bg-card border border-card-border rounded-lg">
                  <div className="w-2 h-2 rounded-full bg-accent mt-1.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-xs text-foreground">{label}</p>
                    <p className="text-xs text-muted-foreground">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Food Safety Standards */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle size={18} className="text-amber-500 shrink-0" />
              <h2 className="text-lg font-semibold text-foreground">Food Safety Standards We Follow</h2>
            </div>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-foreground mb-2">Storage &amp; Handling</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>Dry goods stored in cool, dry, pest-free conditions at temperatures below 25°C.</li>
                  <li>Dairy and perishables maintained in refrigerated storage at 1–4°C.</li>
                  <li>Frozen items stored at or below −18°C.</li>
                  <li>FIFO (First In, First Out) rotation strictly followed to minimise expiry risk.</li>
                  <li>Separate storage areas for raw and processed foods to prevent cross-contamination.</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Hygiene &amp; Sanitation</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>Regular cleaning and sanitisation of storage areas, shelves, and delivery equipment.</li>
                  <li>All food handlers maintain personal hygiene and wear appropriate protective gear.</li>
                  <li>Pest control measures in place and documented as per FSSAI guidelines.</li>
                  <li>Potable water used for all cleaning and food-contact purposes.</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Quality Checks</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>All incoming stock inspected for damage, expiry, and FSSAI compliance before acceptance.</li>
                  <li>Products with damaged seals, missing labels, or approaching expiry are not offered for sale.</li>
                  <li>Supplier invoices and FSSAI certificates verified and retained for audit purposes.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Consumer Rights */}
          <section className="bg-amber-50 border border-amber-200 rounded-xl p-6">
            <div className="flex items-start gap-3 mb-4">
              <AlertTriangle size={20} className="text-amber-600 mt-0.5 shrink-0" />
              <div>
                <h2 className="text-lg font-semibold text-foreground">Your Rights as a Consumer</h2>
                <p className="text-xs text-muted-foreground mt-0.5">Under the Consumer Protection Act, 2019 &amp; FSS Act, 2006</p>
              </div>
            </div>
            <ul className="space-y-2 text-sm">
              {[
                "Right to be protected against marketing of goods that are hazardous to life and property.",
                "Right to be informed about the quality, quantity, potency, purity, standard, and price of goods.",
                "Right to be assured access to a variety of goods at competitive prices.",
                "Right to be heard and assured that your interests will receive due consideration.",
                "Right to seek redressal against unfair trade practices or restrictive trade practices.",
                "Right to consumer education — to be informed about your rights and remedies.",
              ].map((right, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-amber-600 font-bold shrink-0">✓</span>
                  <span>{right}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Grievance / Recall */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <Phone size={18} className="text-primary shrink-0" />
              <h2 className="text-lg font-semibold text-foreground">Food Safety Grievances &amp; Product Recalls</h2>
            </div>
            <p className="mb-4">
              If you have a food safety concern, suspect adulteration, or wish to report a product quality issue,
              please contact us immediately:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="p-4 bg-card border border-card-border rounded-xl">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Store Contact</p>
                <p className="font-semibold text-sm">+91 79067 32421</p>
                <p className="text-sm text-muted-foreground">13shyam12341235@gmail.com</p>
                <p className="text-xs text-muted-foreground mt-1">Mon–Sat 7am–9pm, Sun 8am–7pm</p>
              </div>
              <div className="p-4 bg-card border border-card-border rounded-xl">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">FSSAI Consumer Helpline</p>
                <p className="font-semibold text-sm">1800-11-4000</p>
                <p className="text-sm text-muted-foreground">foodsafety.gov.in</p>
                <p className="text-xs text-muted-foreground mt-1">Toll-free, available 24×7</p>
              </div>
            </div>
            <div className="p-4 bg-card border border-card-border rounded-xl">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">National Consumer Helpline</p>
              <p className="text-sm">
                <span className="font-semibold">1800-11-4000 / 14404</span> &nbsp;·&nbsp;
                <a href="https://consumerhelpline.gov.in" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  consumerhelpline.gov.in
                </a>
                &nbsp;·&nbsp; SMS "NCHF" to 8130009809
              </p>
            </div>
          </section>

          {/* Disclaimer */}
          <section className="border-t border-border pt-8">
            <p className="text-xs text-muted-foreground">
              <strong>Disclaimer:</strong> The information on this page is provided for transparency and consumer
              awareness. While we make every effort to ensure accuracy, regulatory requirements may change. For the
              most current FSSAI regulations, please refer to{" "}
              <a href="https://www.fssai.gov.in" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                www.fssai.gov.in
              </a>
              . Last reviewed: January 2025.
            </p>
          </section>

        </div>
      </div>

      <Footer />
    </div>
  );
}
