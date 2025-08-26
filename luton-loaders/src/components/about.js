export function createAbout() {
  return `
    <section id="about" class="about" aria-labelledby="about-heading">
      <div class="container about-container">
        <div class="about-text">
          <h2 id="about-heading">Why Choose The Luton Loaders?</h2>
          <p>
            At <strong>The Luton Loaders Ltd</strong>, we combine 
            <em>professional removals</em> with our eco-friendly 
            <strong>EcoClear Waste & Removals</strong> service. 
            Based in Hampshire, we support families and businesses across the UK 
            with reliable, stress-free moving and clearance solutions.
          </p>
          <ul class="about-list">
            <li>✅ Local & long-distance removals</li>
            <li>✅ EcoClear waste clearance with recycling focus</li>
            <li>✅ Home & office relocation specialists</li>
            <li>✅ Friendly, professional, fully insured team</li>
          </ul>
        </div>
        <div class="about-image">
          <img src="./src/assets/about-team.png" alt="The Luton Loaders team at work" />
        </div>
      </div>
    </section>
  `;
}