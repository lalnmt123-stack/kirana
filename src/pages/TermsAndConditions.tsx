import { Footer } from "@/components/Footer";

export default function TermsAndConditions() {
  return (
    <div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-10">
          <p className="text-xs text-primary font-semibold uppercase tracking-wider mb-2">Legal</p>
          <h1 className="text-3xl font-bold mb-3">Terms &amp; Conditions</h1>
          <p className="text-sm text-muted-foreground">
            Last updated: January 1, 2025 &nbsp;·&nbsp; Effective for all orders placed on or after this date.
          </p>
        </div>

        <div className="space-y-10 text-sm text-foreground/80 leading-relaxed">

          {/* 1. Acceptance */}
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">1. Acceptance of Terms</h2>
            <p>
              By accessing or using the Sangam Kirana Store website and placing orders through it, you agree to be
              bound by these Terms &amp; Conditions. If you do not agree with any part of these terms, please do not
              use our services.
            </p>
          </section>

          {/* 2. About Us */}
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">2. About Us</h2>
            <p>
              Sangam Kirana Store is a family-owned grocery and daily-essentials store located at 45, Gandhi Nagar,
              Main Bazaar, Jaipur, Rajasthan – 302001. We operate both a physical store and this online platform to
              serve our community.
            </p>
          </section>

          {/* 3. Products & Pricing */}
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">3. Products &amp; Pricing</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>All prices are listed in Indian Rupees (₹) and are inclusive of applicable taxes unless stated otherwise.</li>
              <li>We reserve the right to change prices at any time without prior notice. The price at the time of order confirmation is the price you will be charged.</li>
              <li>Product images are for illustrative purposes only. Actual packaging may vary.</li>
              <li>We make every effort to keep stock information accurate, but availability is not guaranteed until your order is confirmed.</li>
            </ul>
          </section>

          {/* 4. Orders */}
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">4. Orders &amp; Order Confirmation</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>Placing an item in your cart does not constitute a reservation or guarantee of availability.</li>
              <li>An order is confirmed only after you receive a confirmation notification from us.</li>
              <li>We reserve the right to cancel or refuse any order at our discretion, including cases of pricing errors or suspected fraud.</li>
              <li>You are responsible for providing accurate delivery information. We are not liable for failed deliveries due to incorrect addresses.</li>
            </ul>
          </section>

          {/* 5. Delivery */}
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">5. Delivery</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>Same-day delivery is available for orders placed before 2:00 PM within a 5 km radius of our store.</li>
              <li>Delivery times are estimates and may vary due to traffic, weather, or high demand.</li>
              <li>Delivery charges, if any, will be clearly shown at checkout before you confirm your order.</li>
              <li>Risk of loss and title for products pass to you upon delivery.</li>
            </ul>
          </section>

          {/* 6. Payment */}
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">6. Payment</h2>
            <p>
              We accept cash on delivery and other payment methods as displayed at checkout. All online transactions
              are processed securely. We do not store your payment card details on our servers.
            </p>
          </section>

          {/* 7. Refund Policy */}
          <section id="refund-policy" className="bg-primary/5 border border-primary/20 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">7. Refund &amp; Return Policy</h2>

            <p className="mb-4">
              We want you to be completely satisfied with every purchase. If something isn't right, here's how we
              handle it.
            </p>

            <div className="space-y-5">
              <div>
                <h3 className="font-semibold text-foreground mb-2">Eligible Items for Return</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Damaged or defective products received at delivery.</li>
                  <li>Wrong item delivered (different from what was ordered).</li>
                  <li>Expired products delivered.</li>
                  <li>Sealed packaged goods that are unopened and in original condition, reported within 24 hours of delivery.</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-2">Non-Returnable Items</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Fresh produce, dairy, eggs, and perishable items (unless damaged or expired on delivery).</li>
                  <li>Opened or partially used products.</li>
                  <li>Items without original packaging.</li>
                  <li>Products not purchased from Sangam Kirana Store.</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-2">How to Request a Refund</h3>
                <ol className="list-decimal pl-5 space-y-1">
                  <li>Contact us within <strong>24 hours</strong> of receiving your order.</li>
                  <li>Reach us by phone at <strong>+91 98765 43210</strong> or email at <strong>hello@sangamkirana.in</strong>.</li>
                  <li>Share your order details and a photo of the item if it is damaged or incorrect.</li>
                  <li>Our team will review your request and respond within 1 business day.</li>
                </ol>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-2">Refund Processing</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Approved refunds for online payments will be credited back to the original payment method within <strong>5–7 business days</strong>.</li>
                  <li>Cash on delivery orders will be refunded in cash at the time of item pickup or on your next order.</li>
                  <li>We may offer a store credit or replacement as an alternative to a cash refund, at our discretion.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 8. Limitation of Liability */}
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">8. Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by law, Sangam Kirana Store shall not be liable for any indirect,
              incidental, or consequential damages arising from the use of our website or products. Our total
              liability for any claim shall not exceed the amount paid for the specific order in question.
            </p>
          </section>

          {/* 9. Privacy */}
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">9. Privacy</h2>
            <p>
              We collect only the information necessary to process your orders and improve your experience. We do
              not sell or share your personal data with third parties for marketing purposes. Your information is
              stored securely and used solely for order fulfillment and customer support.
            </p>
          </section>

          {/* 10. Changes */}
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">10. Changes to These Terms</h2>
            <p>
              We may update these Terms &amp; Conditions from time to time. The updated version will be posted on
              this page with a revised "Last updated" date. Continued use of our services after changes constitutes
              your acceptance of the new terms.
            </p>
          </section>

          {/* 11. Contact */}
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">11. Contact Us</h2>
            <p>
              For any questions about these terms or our refund policy, please reach out:
            </p>
            <ul className="mt-3 space-y-1">
              <li><span className="font-medium">Address:</span> 45, Gandhi Nagar, Main Bazaar, Jaipur, Rajasthan – 302001</li>
              <li><span className="font-medium">Phone:</span> +91 98765 43210</li>
              <li><span className="font-medium">Email:</span> hello@sangamkirana.in</li>
              <li><span className="font-medium">Hours:</span> Mon–Sat 7am–9pm, Sun 8am–7pm</li>
            </ul>
          </section>

        </div>
      </div>

      <Footer />
    </div>
  );
}
