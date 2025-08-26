export function createContact() {
  return `
    <section id="contact" class="contact" aria-labelledby="contact-heading">
      <div class="container contact-container">
        <div class="contact-info">
          <h2 id="contact-heading">Contact Us</h2>
          <p>We’d love to hear from you. Call or email us today for a free quote.</p>
          <address class="contact-list">
            <p>📞 <strong>Phone:</strong> <a href="tel:07391338161">07391 338161</a></p>
            <p>✉️ <strong>Email:</strong> <a href="mailto:enquiries@thelutonloaders.co.uk">enquiries@thelutonloaders.co.uk</a></p>
          </address>
          <div class="contact-cta">
            <a href="tel:07391338161" class="btn-primary">📞 Call Now</a>
            <a href="mailto:enquiries@thelutonloaders.co.uk" class="btn-secondary">✉️ Get a Free Quote</a>
          </div>
        </div>
      </div>
    </section>
  `;
}