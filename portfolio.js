import React from 'react'

import Script from 'dangerous-html/react'
import { Helmet } from 'react-helmet'

import Navigation from '../components/navigation'
import Footer from '../components/footer'
import './portfolio.css'

const Portfolio = (props) => {
  return (
    <div className="portfolio-container10">
      <Helmet>
        <title>Portfolio - Intrepid Cavernous Rat</title>
        <meta
          property="og:title"
          content="Portfolio - Intrepid Cavernous Rat"
        />
      </Helmet>
      <Navigation></Navigation>
      <div className="portfolio-container11">
        <div className="portfolio-container12">
          <Script
            html={`<style>
        @keyframes slideInLeft {from {opacity: 0;
transform: translateX(-50px);}
to {opacity: 1;
transform: translateX(0);}}@keyframes slideInRight {from {opacity: 0;
transform: translateX(50px);}
to {opacity: 1;
transform: translateX(0);}}
        </style> `}
          ></Script>
        </div>
      </div>
      <div className="portfolio-container13">
        <div className="portfolio-container14">
          <Script
            html={`<style>
@media (prefers-reduced-motion: reduce) {
* {
  animation-duration: 0.01ms !important;
  animation-iteration-count: 1 !important;
  transition-duration: 0.01ms !important;
}
}
</style>`}
          ></Script>
        </div>
      </div>
      <div className="portfolio-container15">
        <div className="portfolio-container16">
          <Script
            html={`<script defer data-name="portfolio-interactions">
(function(){
  // Gallery filter functionality
  const filterButtons = document.querySelectorAll(".filter-btn")
  const galleryItems = document.querySelectorAll(".gallery-item")

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Remove active class from all buttons
      filterButtons.forEach((btn) => btn.classList.remove("active"))
      // Add active class to clicked button
      button.classList.add("active")

      const filter = button.getAttribute("data-filter")

      galleryItems.forEach((item) => {
        if (filter === "all" || item.classList.contains(filter)) {
          item.style.display = "block"
          item.style.animation = "fadeIn 0.5s ease-out"
        } else {
          item.style.display = "none"
        }
      })
    })
  })

  // Video play/pause on hover for gallery items
  const galleryVideos = document.querySelectorAll(".gallery-item video")

  galleryVideos.forEach((video) => {
    const item = video.closest(".gallery-item")

    item.addEventListener("mouseenter", () => {
      video.play().catch((e) => console.log("Video play failed:", e))
    })

    item.addEventListener("mouseleave", () => {
      video.pause()
      video.currentTime = 0
    })
  })

  // Intersection Observer for scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.animation = "slideInUp 0.8s ease-out"
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  // Observe all major sections
  const sections = document.querySelectorAll("section")
  sections.forEach((section) => {
    section.style.opacity = "0"
    section.style.transform = "translateY(30px)"
    observer.observe(section)
  })

  // Add fadeIn animation for gallery filtering
  const style = document.createElement("style")
  style.textContent = \`
  @keyframes fadeIn {
    from { opacity: 0; transform: scale(0.9); }
    to { opacity: 1; transform: scale(1); }
  }
  
  @keyframes slideInUp {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }
\`
  document.head.appendChild(style)

  // Parallax effect for hero section
  const heroSection = document.querySelector(".hero-section")
  const heroContent = document.querySelector(".hero-content")

  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset
    const rate = scrolled * -0.5

    if (heroSection && scrolled < window.innerHeight) {
      heroContent.style.transform = \`translateY(\${rate}px)\`
    }
  })

  // Case study hover effects
  const caseStudies = document.querySelectorAll(".case-study")

  caseStudies.forEach((study) => {
    study.addEventListener("mouseenter", () => {
      const metrics = study.querySelectorAll(".metric")
      metrics.forEach((metric, index) => {
        setTimeout(() => {
          metric.style.transform = "scale(1.1)"
          metric.style.transition = "transform 0.3s ease-out"
        }, index * 100)
      })
    })

    study.addEventListener("mouseleave", () => {
      const metrics = study.querySelectorAll(".metric")
      metrics.forEach((metric) => {
        metric.style.transform = "scale(1)"
      })
    })
  })

  // Contact method interaction enhancements
  const contactMethods = document.querySelectorAll(".contact-method")

  contactMethods.forEach((method) => {
    method.addEventListener("click", () => {
      const btn = method.querySelector(".btn")
      if (btn) {
        btn.style.transform = "scale(0.95)"
        setTimeout(() => {
          btn.style.transform = "scale(1)"
        }, 150)
      }
    })
  })
})()
</script>`}
          ></Script>
        </div>
      </div>
      <main>
        <section id="hero" className="hero-section1">
          <div className="hero-container">
            <div className="hero-content1">
              <div className="hero-text1">
                <h1 className="hero-title">VisualCraftsman</h1>
                <p className="hero-tagline">Where story and craft converge</p>
                <div className="hero-bio">
                  <p className="section-content">
                    {' '}
                    Ogtay Novruzzada — European-based designer &amp; video
                    editor crafting cinematic visuals, refined photo retouching,
                    and memorable brand identities.
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                  <p className="section-content">
                    {' '}
                    I turn ideas into moving art: narrative-driven edits,
                    editorial-grade color, and design that amplifies voice and
                    purpose.
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                </div>
                <button className="btn btn-primary">View Portfolio</button>
              </div>
              <div className="hero-media">
                <div className="featured-reel">
                  <video
                    autoPlay="true"
                    muted="true"
                    loop="true"
                    playsInline="true"
                    poster="https://images.pexels.com/videos/2297636/pictures/preview-0.jpg"
                    src="https://videos.pexels.com/video-files/2297636/2297636-hd_1280_720_30fps.mp4"
                  ></video>
                  <div className="reel-overlay">
                    <p className="reel-description">
                      {' '}
                      Featured reel: a curated montage of recent work showcasing
                      cinematic cuts, brand films, motion design, and photo
                      transformations
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="hero-divider"></div>
          </div>
        </section>
        <section id="case-studies" className="case-studies-section">
          <div className="container">
            <div className="section-header1">
              <h2 className="section-title">
                {' '}
                Case Studies — Crafted Narratives, Measured Impact
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </h2>
              <p className="section-subtitle">
                {' '}
                Each case here is a visual essay: the brief, the creative
                investigation, the precise craft, and the measurable outcomes.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
            </div>
            <div className="case-studies-grid">
              <article className="case-study large">
                <div className="case-image">
                  <img
                    src="https://images.pexels.com/photos/7991118/pexels-photo-7991118.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                    alt="Aurora Series Fashion Film"
                    loading="lazy"
                  />
                  <div className="case-overlay">
                    <div className="case-metrics">
                      <span className="metric">+48% pre-orders</span>
                      <span className="metric">+37% engagement</span>
                    </div>
                  </div>
                </div>
                <div className="case-content">
                  <h3 className="case-title">
                    Aurora Series — Luxury Fashion Film
                  </h3>
                  <p className="case-brief">
                    {' '}
                    Position a boutique European fashion label as both artisanal
                    and avant-garde ahead of a seasonal launch.
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                  <p className="case-outcome">
                    {' '}
                    48% lift in pre-order signups, feature in two regional
                    fashion weeks, and a 37% increase in Instagram engagement
                    within four weeks.
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                </div>
              </article>
              <article className="case-study medium">
                <div className="case-image">
                  <img
                    src="https://images.pexels.com/photos/3652801/pexels-photo-3652801.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                    alt="Museum of Sound Exhibition"
                    loading="lazy"
                  />
                  <div className="case-overlay">
                    <div className="case-metrics">
                      <span className="metric">+62% ticket sales</span>
                      <span className="metric">+80% social reach</span>
                    </div>
                  </div>
                </div>
                <div className="case-content">
                  <h3 className="case-title">
                    Museum of Sound — Exhibition Trailer
                  </h3>
                  <p className="case-brief">
                    {' '}
                    Create an immersive trailer that translates an audio-focused
                    exhibition into compelling visuals.
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                  <p className="case-outcome">
                    {' '}
                    62% increase in advance ticket sales and sustained social
                    reach growth of 80%.
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                </div>
              </article>
              <article className="case-study medium">
                <div className="case-image">
                  <img
                    src="https://images.pexels.com/photos/6752421/pexels-photo-6752421.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                    alt="Artisan Distillery Brand"
                    loading="lazy"
                  />
                  <div className="case-overlay">
                    <div className="case-metrics">
                      <span className="metric">210% ROI</span>
                      <span className="metric">5K+ signups</span>
                    </div>
                  </div>
                </div>
                <div className="case-content">
                  <h3 className="case-title">
                    Artisan Distillery — Brand Identity
                  </h3>
                  <p className="case-brief">
                    {' '}
                    Launch a craft spirit with a narrative balancing heritage
                    techniques and modern design sensibility.
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                  <p className="case-outcome">
                    {' '}
                    210% ROI on launch ad spend and 5,000+ mailing list signups
                    in first month.
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                </div>
              </article>
              <article className="case-study small">
                <div className="case-image">
                  <img
                    src="https://images.pexels.com/photos/17980367/pexels-photo-17980367.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                    alt="Urban Ballet Documentary"
                    loading="lazy"
                  />
                  <div className="case-overlay">
                    <div className="case-metrics">
                      <span className="metric">2x festivals</span>
                      <span className="metric">+45% conversions</span>
                    </div>
                  </div>
                </div>
                <div className="case-content">
                  <h3 className="case-title">Urban Ballet — Documentary</h3>
                  <p className="case-brief">
                    {' '}
                    Document a contemporary dance collective to grow patronage
                    and festival bookings.
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                  <p className="case-outcome">
                    {' '}
                    Festival invitations doubled and 45% rise in ticket
                    conversions.
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                </div>
              </article>
              <article className="case-study small">
                <div className="case-image">
                  <img
                    src="https://images.pexels.com/photos/29867170/pexels-photo-29867170.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                    alt="Tech Atelier Product"
                    loading="lazy"
                  />
                  <div className="case-overlay">
                    <div className="case-metrics">
                      <span className="metric">72h targets hit</span>
                      <span className="metric">+28% conversion</span>
                    </div>
                  </div>
                </div>
                <div className="case-content">
                  <h3 className="case-title">Tech Atelier — Product Reveal</h3>
                  <p className="case-brief">
                    {' '}
                    Translate a tactile artisanal-tech product into clear,
                    desirably presented digital assets.
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                  <p className="case-outcome">
                    {' '}
                    Pre-order targets hit within 72 hours and 28% conversion
                    improvement.
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section id="gallery" className="gallery-section1">
          <div className="container">
            <div className="section-header1">
              <h2 className="section-title">Showcase Gallery</h2>
              <p className="section-subtitle">
                {' '}
                A curated gallery of crafted visuals—each piece a study in mood,
                motion, and meticulous finish.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
            </div>
            <div className="gallery-filters">
              <button data-filter="all" className="filter-btn active">
                All Work
              </button>
              <button data-filter="video" className="filter-btn">
                Videos
              </button>
              <button data-filter="photography" className="filter-btn">
                {' '}
                Photography
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </button>
              <button data-filter="design" className="filter-btn">
                Design
              </button>
            </div>
            <div className="gallery-grid1">
              <div data-category="video" className="gallery-item1 video">
                <div className="gallery-media">
                  <video
                    muted="true"
                    loop="true"
                    playsInline="true"
                    poster="https://images.pexels.com/videos/30829214/pictures/preview-0.jpg"
                    src="https://videos.pexels.com/video-files/30829214/13184937_640_360_25fps.mp4"
                  ></video>
                  <div className="media-overlay">
                    <div className="media-info">
                      <h3>Cinematic Brand Film</h3>
                      <p>Color-graded narrative reel</p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                data-category="photography"
                className="gallery-item1 photography"
              >
                <div className="gallery-media">
                  <img
                    src="https://images.pexels.com/photos/3892369/pexels-photo-3892369.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                    alt="High-end product photography"
                    loading="lazy"
                  />
                  <div className="media-overlay">
                    <div className="media-info">
                      <h3>Product Portfolio</h3>
                      <p>Editorial retouching &amp; enhancement</p>
                    </div>
                  </div>
                </div>
              </div>
              <div data-category="design" className="gallery-item1 design">
                <div className="gallery-media">
                  <img
                    src="https://images.pexels.com/photos/22065503/pexels-photo-22065503.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                    alt="Brand identity design"
                    loading="lazy"
                  />
                  <div className="media-overlay">
                    <div className="media-info">
                      <h3>Brand Identity</h3>
                      <p>Logo &amp; visual system</p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                data-category="photography"
                className="gallery-item1 photography"
              >
                <div className="gallery-media">
                  <img
                    src="https://images.pexels.com/photos/12606872/pexels-photo-12606872.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                    alt="Portrait retouching"
                    loading="lazy"
                  />
                  <div className="media-overlay">
                    <div className="media-info">
                      <h3>Portrait Series</h3>
                      <p>Precision retouching</p>
                    </div>
                  </div>
                </div>
              </div>
              <div data-category="video" className="gallery-item1 video">
                <div className="gallery-media">
                  <img
                    src="https://images.pexels.com/photos/30826569/pexels-photo-30826569.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                    alt="Motion design"
                    loading="lazy"
                  />
                  <div className="media-overlay">
                    <div className="media-info">
                      <h3>Motion Graphics</h3>
                      <p>Animated brand elements</p>
                    </div>
                  </div>
                </div>
              </div>
              <div data-category="design" className="gallery-item1 design">
                <div className="gallery-media">
                  <img
                    src="https://images.pexels.com/photos/11189626/pexels-photo-11189626.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                    alt="Campaign design"
                    loading="lazy"
                  />
                  <div className="media-overlay">
                    <div className="media-info">
                      <h3>Campaign Assets</h3>
                      <p>Multi-platform design</p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                data-category="photography"
                className="gallery-item1 photography"
              >
                <div className="gallery-media">
                  <img
                    src="https://images.pexels.com/photos/34026092/pexels-photo-34026092.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                    alt="Lifestyle photography"
                    loading="lazy"
                  />
                  <div className="media-overlay">
                    <div className="media-info">
                      <h3>Lifestyle Campaign</h3>
                      <p>Commercial photography</p>
                    </div>
                  </div>
                </div>
              </div>
              <div data-category="design" className="gallery-item1 design">
                <div className="gallery-media">
                  <img
                    src="https://images.pexels.com/photos/413960/pexels-photo-413960.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                    alt="Marketing materials"
                    loading="lazy"
                  />
                  <div className="media-overlay">
                    <div className="media-info">
                      <h3>Marketing Suite</h3>
                      <p>Cohesive visual language</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="services" className="services-section1">
          <div className="container">
            <div className="section-header1">
              <h2 className="section-title">Selected Services</h2>
              <p className="section-subtitle">
                {' '}
                Comprehensive creative solutions for modern brands
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
            </div>
            <div className="services-grid1">
              <div className="service-card1">
                <div className="service-icon1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                    >
                      <path d="m16 13l5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"></path>
                      <rect width="14" height="12" x="2" y="6" rx="2"></rect>
                    </g>
                  </svg>
                </div>
                <h3 className="service-title">Video Editing</h3>
                <p className="service-description">
                  {' '}
                  Cinematic storytelling, surgical pacing. Crafting brand films,
                  product reels, and social-first shorts that marry emotion and
                  motion.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <ul className="service-features1">
                  <li>
                    <span>Color-graded narratives</span>
                  </li>
                  <li>
                    <span>Seamless cuts &amp; sound design</span>
                  </li>
                  <li>
                    <span>Measurable engagement uplift</span>
                  </li>
                </ul>
              </div>
              <div className="service-card1">
                <div className="service-icon1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                    >
                      <path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"></path>
                      <circle cx="12" cy="13" r="3"></circle>
                    </g>
                  </svg>
                </div>
                <h3 className="service-title">Photo Editing</h3>
                <p className="service-description">
                  {' '}
                  Artistic retouching, editorial polish. High-end portrait,
                  product and lifestyle enhancements that preserve authenticity
                  while elevating mood.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <ul className="service-features1">
                  <li>
                    <span>Color harmonization</span>
                  </li>
                  <li>
                    <span>Texture restoration</span>
                  </li>
                  <li>
                    <span>Campaign-ready visuals</span>
                  </li>
                </ul>
              </div>
              <div className="service-card1">
                <div className="service-icon1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                    >
                      <path d="M12 22a1 1 0 0 1 0-20a10 9 0 0 1 10 9a5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"></path>
                      <circle
                        cx="13.5"
                        cy="6.5"
                        r=".5"
                        fill="currentColor"
                      ></circle>
                      <circle
                        cx="17.5"
                        cy="10.5"
                        r=".5"
                        fill="currentColor"
                      ></circle>
                      <circle
                        cx="6.5"
                        cy="12.5"
                        r=".5"
                        fill="currentColor"
                      ></circle>
                      <circle
                        cx="8.5"
                        cy="7.5"
                        r=".5"
                        fill="currentColor"
                      ></circle>
                    </g>
                  </svg>
                </div>
                <h3 className="service-title">Design</h3>
                <p className="service-description">
                  {' '}
                  Visual identities that sing. Logo systems, packaging, and
                  marketing collateral built from concept to craft.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <ul className="service-features1">
                  <li>
                    <span>Thoughtful typography</span>
                  </li>
                  <li>
                    <span>Bespoke illustration</span>
                  </li>
                  <li>
                    <span>Print &amp; digital optimization</span>
                  </li>
                </ul>
              </div>
              <div className="service-card1">
                <div className="service-icon1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                    >
                      <path d="M16 7h6v6"></path>
                      <path d="m22 7l-8.5 8.5l-5-5L2 17"></path>
                    </g>
                  </svg>
                </div>
                <h3 className="service-title">Social Media Marketing</h3>
                <p className="service-description">
                  {' '}
                  Strategy with a creative heartbeat. Content calendars,
                  platform-native formats, and paid-social creative that turn
                  design into attention.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <ul className="service-features1">
                  <li>
                    <span>Growth-focused strategy</span>
                  </li>
                  <li>
                    <span>Improved conversions</span>
                  </li>
                  <li>
                    <span>Sustained brand voice</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section id="testimonials" className="testimonials-section">
          <div className="container">
            <div className="section-header1">
              <h2 className="section-title">Client Testimonials</h2>
              <p className="section-subtitle">
                Voices from collaborative partnerships
              </p>
            </div>
            <div className="testimonials-grid">
              <blockquote className="testimonial">
                <span className="portfolio-testimonial-text1">
                  {' '}
                  &quot;VisualCraftsman transformed our brand story into a
                  cinematic experience. Ogtay&apos;s edits elevated our
                  campaign—engagement doubled and every frame felt intentionally
                  crafted.&quot;
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </span>
                <footer className="portfolio-testimonial-author1">
                  <cite>— Lina M., Creative Director, Muse Collective</cite>
                </footer>
              </blockquote>
              <blockquote className="testimonial">
                <span className="portfolio-testimonial-text2">
                  {' '}
                  &quot;Precision meets poetry. The video and photo retouching
                  brought our archive to life with an artistry that exceeded
                  expectations.&quot;
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </span>
                <footer className="portfolio-testimonial-author2">
                  <cite>— Dr. Pavel R., Curator, Eastern Arts Institute</cite>
                </footer>
              </blockquote>
              <blockquote className="testimonial">
                <span className="portfolio-testimonial-text3">
                  {' '}
                  &quot;Strategic, bold, and beautifully executed.
                  VisualCraftsman reimagined our social content into a cohesive
                  visual language.&quot;
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </span>
                <footer className="portfolio-testimonial-author3">
                  <cite>— Sofia K., Head of Marketing, Atelier Luxe</cite>
                </footer>
              </blockquote>
              <blockquote className="testimonial">
                <span className="portfolio-testimonial-text4">
                  {' '}
                  &quot;Working with Ogtay felt like commissioning a visual
                  artist. He listens, experiments, and delivers polished work
                  that feels both original and deeply aligned with our
                  voice.&quot;
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </span>
                <footer className="portfolio-testimonial-author4">
                  <cite>— Marco T., Founder, Wildwood Records</cite>
                </footer>
              </blockquote>
              <blockquote className="testimonial">
                <span className="portfolio-testimonial-text5">
                  {' '}
                  &quot;Technical mastery with an artistic soul. Stop-motion,
                  color grading, and seamless cuts—every element was handled
                  with care.&quot;
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </span>
                <footer className="portfolio-testimonial-author5">
                  <cite>— Anya V., Producer, Northern Lights Films</cite>
                </footer>
              </blockquote>
              <blockquote className="testimonial">
                <span className="portfolio-testimonial-text6">
                  {' '}
                  &quot;A rare blend of creative vision and reliable execution.
                  Deadlines were met without compromising on craft.&quot;
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </span>
                <footer className="portfolio-testimonial-author6">
                  <cite>— Henry S., Creative Lead, Bloom &amp; Co.</cite>
                </footer>
              </blockquote>
            </div>
          </div>
        </section>
        <section id="contact" className="contact-section">
          <div className="container">
            <div className="section-header1">
              <h2 className="section-title">Get in Touch</h2>
              <p className="section-subtitle">
                {' '}
                Ready to craft something unforgettable? Let&apos;s sculpt
                visuals that sing.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
            </div>
            <div className="contact-grid">
              <div className="contact-method">
                <div className="contact-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                    >
                      <path d="m22 7l-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path>
                      <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                    </g>
                  </svg>
                </div>
                <h3 className="contact-title">Send a Brief</h3>
                <p className="contact-description">
                  {' '}
                  Share your project details, reference files, or creative
                  vision.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <a href="mailto:hello@visualcraftsman.com?subject=">
                  <div className="btn btn-outline">
                    <span>
                      {' '}
                      hello@visualcraftsman.com
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </div>
                </a>
              </div>
              <div className="contact-method">
                <div className="contact-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                    >
                      <path d="M8 2v4m8-4v4"></path>
                      <rect width="18" height="18" x="3" y="4" rx="2"></rect>
                      <path d="M3 10h18"></path>
                    </g>
                  </svg>
                </div>
                <h3 className="contact-title">Book Discovery Call</h3>
                <p className="contact-description">
                  {' '}
                  Schedule a consultation to map creative direction together.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <button className="btn btn-primary">Book Call</button>
              </div>
              <div className="contact-method">
                <div className="contact-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fill="none"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233a14 14 0 0 0 6.392 6.384"
                    ></path>
                  </svg>
                </div>
                <h3 className="contact-title">Request Quote</h3>
                <p className="contact-description">
                  {' '}
                  Get a tailored proposal with timeline and milestone plan.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <button className="btn btn-secondary">Get Quote</button>
              </div>
            </div>
            <div className="contact-footer">
              <p className="contact-note">
                {' '}
                Europe-based studio — flexible remote collaborations worldwide
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer></Footer>
      <a href="https://play.teleporthq.io/signup">
        <div
          aria-label="Sign up to TeleportHQ"
          className="portfolio-container23"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 19 21"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="portfolio-icon40"
          >
            <path
              d="M9.1017 4.64355H2.17867C0.711684 4.64355 -0.477539 5.79975 -0.477539 7.22599V13.9567C-0.477539 15.3829 0.711684 16.5391 2.17867 16.5391H9.1017C10.5687 16.5391 11.7579 15.3829 11.7579 13.9567V7.22599C11.7579 5.79975 10.5687 4.64355 9.1017 4.64355Z"
              fill="#B23ADE"
            ></path>
            <path
              d="M10.9733 12.7878C14.4208 12.7878 17.2156 10.0706 17.2156 6.71886C17.2156 3.3671 14.4208 0.649963 10.9733 0.649963C7.52573 0.649963 4.73096 3.3671 4.73096 6.71886C4.73096 10.0706 7.52573 12.7878 10.9733 12.7878Z"
              fill="#FF5C5C"
            ></path>
            <path
              d="M17.7373 13.3654C19.1497 14.1588 19.1497 15.4634 17.7373 16.2493L10.0865 20.5387C8.67402 21.332 7.51855 20.6836 7.51855 19.0968V10.5141C7.51855 8.92916 8.67402 8.2807 10.0865 9.07221L17.7373 13.3654Z"
              fill="#2874DE"
            ></path>
          </svg>
          <span className="portfolio-text45">Built in TeleportHQ</span>
        </div>
      </a>
    </div>
  )
}

export default Portfolio
