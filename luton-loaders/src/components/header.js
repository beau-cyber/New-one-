export function createHeader() {
  return `
    <header class="site-header">
      <div class="container header-container">
        <a href="/" class="logo" aria-label="The Luton Loaders Ltd Home">
          <img src="./src/assets/logo.png" alt="The Luton Loaders Ltd Logo" class="site-logo"/>
          <span class="logo-text">The Luton Loaders Ltd</span>
        </a>
        <nav class="nav" role="navigation" aria-label="Primary Navigation">
          <ul id="primary-navigation">
            <li><a href="#services">Services</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#testimonials">Testimonials</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
        <div class="contact-header">
          <a href="tel:07391338161" class="phone">07391 338161</a>
        </div>
      </div>
    </header>
  `;
}