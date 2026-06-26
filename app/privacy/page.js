export const metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <article className="post-content">
      <h1>Privacy Policy</h1>
      <p><em>Last updated: June 2026</em></p>

      <p>
        This Privacy Policy explains how HonestPicks ("we", "us",
        "this site") collects, uses, and protects information when you visit
        this website.
      </p>

      <h2>Information we collect</h2>
      <p>
        We do not require you to create an account, sign up, or submit personal
        information (such as your name, email, or phone number) to browse this site.
      </p>
      <p>When you click an affiliate link (e.g. a "Buy on Amazon" or "Buy on
        Flipkart" button), we automatically log a small amount of non-personally-identifying
        information: which product was clicked, which retailer you were sent to, the page you
        clicked from, and the date/time. This is used only to understand which content readers
        find useful, and is not linked to your name, email, or any other identifying detail.
      </p>
      <p>
        Like most websites, our hosting and infrastructure providers (see below) may automatically
        log standard technical information such as IP address, browser type, and pages visited,
        for security and performance purposes.
      </p>

      <h2>Cookies</h2>
      <p>
        This site itself does not set tracking or advertising cookies for visitors. However,
        once you click through to Amazon or Flipkart, those sites set their own cookies in
        accordance with their own privacy policies, which we encourage you to review:{" "}
        <a href="https://www.amazon.in/gp/help/customer/display.html?nodeId=GX7NJQ4ZB8MHFRNJ" target="_blank" rel="noopener">Amazon Privacy Notice</a>{" "}
        and{" "}
        <a href="https://www.flipkart.com/pages/privacypolicy" target="_blank" rel="noopener">Flipkart Privacy Policy</a>.
      </p>

      <h2>Third-party services we use</h2>
      <p>This site is built and operated using the following third-party services, each with their own privacy practices:</p>
      <ul>
        <li><strong>Vercel</strong> (hosting) — may log standard request/IP data for serving the site.</li>
        <li><strong>MongoDB Atlas</strong> (database) — stores our product/content data and the anonymous click logs described above.</li>
        <li><strong>Amazon Associates Program</strong> and <strong>Flipkart Affiliate Program</strong> — we link to products on these platforms and may earn a commission on qualifying purchases. See our <a href="/disclosure">Affiliate Disclosure</a> for details.</li>
      </ul>

      <h2>How we use the information we collect</h2>
      <ul>
        <li>To understand which products and guides are most useful to readers</li>
        <li>To maintain and improve the security and performance of the site</li>
        <li>To fulfil our obligations as a participant in the Amazon Associates and Flipkart Affiliate programs</li>
      </ul>

      <h2>What we don't do</h2>
      <p>
        We do not sell your data. We do not share data with third parties beyond what is
        necessary to operate the affiliate links and hosting infrastructure described above.
        We do not run a comment system, contact form, or newsletter at this time — if that
        changes, this policy will be updated to reflect what data those features collect.
      </p>

      <h2>Children's privacy</h2>
      <p>
        This site is not directed at children under 13, and we do not knowingly collect
        personal information from children.
      </p>

      <h2>Your choices</h2>
      <p>
        Since we don't collect personally-identifying information directly, there is no
        account or profile to access or delete on this site. To control cookies set by Amazon
        or Flipkart after you click through, refer to their respective privacy policies linked
        above, or your browser's cookie settings.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this Privacy Policy from time to time, for example as the site adds new
        features. The "Last updated" date at the top of this page will reflect the
        most recent revision.
      </p>

      <h2>Contact</h2>
      <p>
        If you have questions about this policy, you can reach us at{" "}
        <a href="mailto:hello@honestpicks.in">hello@honestpicks.in</a>.
      </p>
    </article>
  );
}
