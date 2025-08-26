export function createFooter() {
  return `
    <footer class="site-footer">
      <div class="container footer-container">
        <div class="footer-brand">
          <img src="./src/assets/logo.png" alt="The Luton Loaders Ltd Logo" class="footer-logo"/>
          <h3>The Luton Loaders Ltd</h3>
          <p>EcoClear Waste & Removals – part of The Luton Loaders Ltd</p>
        </div>
        <nav class="footer-nav" aria-label="Footer Navigation">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#services">Services</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#testimonials">Testimonials</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
        <address class="footer-contact">
          <h4>Contact</h4>
          <p>📞 <a href="tel:07391338161">07391 338161</a></p>
          <p>✉️ <a href="mailto:enquiries@thelutonloaders.co.uk">enquiries@thelutonloaders.co.uk</a></p>
        </address>
        <div class="footer-social">
          <h4>Follow Us</h4>
          <ul>
            <li><a href="#">Facebook</a></li>
            <li><a href="#">Instagram</a></li>
            <li><a href="#">LinkedIn</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-copy">
        <p>© 2024 The Luton Loaders Ltd. All rights reserved. | <a href="/privacy-policy">Privacy Policy</a></p>
      </div>
    </footer>
  `;
}