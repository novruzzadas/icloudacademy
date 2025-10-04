import React from 'react'

import Script from 'dangerous-html/react'
import { Helmet } from 'react-helmet'

import Navigation from '../components/navigation'
import Footer from '../components/footer'
import './home.css'

const Home = (props) => {
  return (
    <div className="home-container10">
      <Helmet>
        <title>Intrepid Cavernous Rat</title>
        <meta property="og:title" content="Intrepid Cavernous Rat" />
      </Helmet>
      <Navigation></Navigation>
      <div className="home-container11">
        <div className="home-container12">
          <Script
            html={`<style>
        @keyframes glow {from {text-shadow: 0 0 20px
        color-mix(in srgb, var(--color-accent) 50%, transparent);}
to {text-shadow: 0 0 30px var(--color-accent),
        0 0 40px color-mix(in srgb, var(--color-accent) 70%, transparent);}}@keyframes float {0%,100% {transform: translateY(0px);}
50% {transform: translateY(-10px);}}
        </style> `}
          ></Script>
        </div>
      </div>
      <div className="home-container13">
        <div className="home-container14">
          <Script
            html={`<style>
* {
  box-sizing: border-box;
}
main {
  overflow-x: hidden;
}
</style>`}
          ></Script>
        </div>
      </div>
      <div className="home-container15">
        <div className="home-container16">
          <Script
            html={`<script defer data-name="homepage-interactions">
(function(){
  // Smooth scroll animation for better UX
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  // Animate elements on scroll
  const animateOnScroll = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  // Apply animation to service cards and gallery items
  document
    .querySelectorAll(".service-card, .gallery-item, .value-point")
    .forEach((el) => {
      el.style.opacity = "0"
      el.style.transform = "translateY(30px)"
      el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
      animateOnScroll.observe(el)
    })

  // Gallery item hover effects with dynamic content loading
  document.querySelectorAll(".gallery-item").forEach((item) => {
    item.addEventListener("mouseenter", function () {
      const overlay = this.querySelector(".gallery-overlay")
      if (overlay) {
        overlay.style.transform = "translateY(0)"
      }
    })

    item.addEventListener("mouseleave", function () {
      const overlay = this.querySelector(".gallery-overlay")
      if (overlay) {
        overlay.style.transform = "translateY(100%)"
      }
    })
  })

  // Enhanced parallax effect for hero section
  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset
    const heroVideo = document.querySelector(".hero-video-container video")
    const heroFloatingStats = document.querySelector(".hero-floating-stats")

    if (heroVideo) {
      heroVideo.style.transform = \`translateY(\${scrolled * 0.5}px)\`
    }

    if (heroFloatingStats) {
      heroFloatingStats.style.transform = \`translateY(\${scrolled * -0.2}px)\`
    }
  })

  // Play button interaction
  document
    .querySelector(".hero-play-btn")
    ?.addEventListener("click", function () {
      // Simulate play button functionality
      this.innerHTML =
        '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><rect width="6" height="14" x="6" y="5" rx="1" fill="none" stroke="currentColor" stroke-width="2"/><rect width="6" height="14" x="12" y="5" rx="1" fill="none" stroke="currentColor" stroke-width="2"/></svg>Playing...'

      setTimeout(() => {
        this.innerHTML =
          '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg>Watch Reel'
      }, 2000)
    })

  // Service cards staggered animation
  document.querySelectorAll(".service-card").forEach((card, index) => {
    card.style.animationDelay = \`\${index * 0.1}s\`
  })

  // Counter animation for stats
  function animateCounters() {
    document.querySelectorAll(".stat-number").forEach((counter) => {
      const target = parseInt(counter.textContent.replace(/[^\d]/g, ""))
      const duration = 2000
      const step = target / (duration / 16)
      let current = 0

      const timer = setInterval(() => {
        current += step
        if (current >= target) {
          counter.textContent = counter.textContent.replace(/\d+/, target)
          clearInterval(timer)
        } else {
          counter.textContent = counter.textContent.replace(
            /\d+/,
            Math.floor(current)
          )
        }
      }, 16)
    })
  }

  // Trigger counter animation when stats are visible
  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounters()
          statsObserver.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.5 }
  )

  document
    .querySelectorAll(".hero-floating-stats, .value-stats")
    .forEach((el) => {
      statsObserver.observe(el)
    })

  // Optimize video loading
  document.querySelectorAll("video").forEach((video) => {
    video.addEventListener("loadedmetadata", () => {
      video.style.opacity = "1"
    })

    video.style.opacity = "0"
    video.style.transition = "opacity 0.5s ease"
  })

  // Dynamic grid adjustment for gallery
  function adjustGalleryLayout() {
    const gallery = document.querySelector(".gallery-grid")
    if (gallery && window.innerWidth < 768) {
      gallery.style.gridTemplateRows = "repeat(20, 60px)"
    } else if (gallery && window.innerWidth < 992) {
      gallery.style.gridTemplateRows = "repeat(12, 80px)"
    }
  }

  window.addEventListener("resize", adjustGalleryLayout)
  adjustGalleryLayout()

  // Enhanced button interactions
  document.querySelectorAll(".btn").forEach((btn) => {
    btn.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-2px)"
    })

    btn.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)"
    })
  })

  // Accessibility improvements
  document.addEventListener("keydown", function (e) {
    if (e.key === "Tab") {
      document.body.classList.add("keyboard-navigation")
    }
  })

  document.addEventListener("mousedown", function () {
    document.body.classList.remove("keyboard-navigation")
  })
})()
</script>`}
          ></Script>
        </div>
      </div>
      <main>
        <section className="hero-section">
          <div className="hero-video-container">
            <video
              autoPlay="true"
              muted="true"
              loop="true"
              playsInline="true"
              src="https://videos.pexels.com/video-files/4683406/4683406-hd_720_1298_50fps.mp4"
            ></video>
            <div className="hero-overlay"></div>
          </div>
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                <span>
                  {' '}
                  Visual
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </span>
                <span className="home-hero-accent">Craftsman</span>
              </h1>
              <p className="hero-subtitle">
                {' '}
                Transforming Ideas Into Stunning Visual Stories
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
              <p className="section-content">
                {' '}
                Professional video editing, photo enhancement, creative design,
                and strategic social media marketing that elevates your
                brand&apos;s digital presence.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
            </div>
            <div className="hero-actions">
              <button className="btn btn-primary btn-lg">View Portfolio</button>
              <button className="hero-play-btn btn btn-lg btn-outline">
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
                    d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"
                  ></path>
                </svg>
                <span>
                  {' '}
                  Watch Reel
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </span>
              </button>
            </div>
          </div>
          <div className="hero-floating-stats">
            <div className="stat-card">
              <div className="stat-number">
                <span>150+</span>
              </div>
              <div className="stat-label">
                <span>Projects Completed</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-number">
                <span>5+</span>
              </div>
              <div className="stat-label">
                <span>Years Experience</span>
              </div>
            </div>
          </div>
        </section>
        <section className="services-section">
          <div className="services-container">
            <div className="section-header">
              <h2 className="section-title">Creative Services</h2>
              <p className="section-subtitle">
                {' '}
                Comprehensive digital solutions tailored to your brand&apos;s
                vision
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
            </div>
            <div className="services-grid">
              <article className="service-card video-editing">
                <div className="service-icon">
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
                <div className="service-content">
                  <h3>Video Editing</h3>
                  <p>
                    {' '}
                    Professional video editing and post-production services that
                    bring your stories to life with cinematic quality and
                    compelling narratives.
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                  <ul className="service-features">
                    <li>
                      <span>Color grading &amp; correction</span>
                    </li>
                    <li>
                      <span>Motion graphics &amp; transitions</span>
                    </li>
                    <li>
                      <span>Audio enhancement &amp; mixing</span>
                    </li>
                  </ul>
                </div>
                <div className="service-image">
                  <img
                    src="https://images.pexels.com/photos/1188751/pexels-photo-1188751.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                    alt="Close-up of a video editing timeline interface on a computer screen, showcasing professional software in action."
                    loading="lazy"
                  />
                </div>
              </article>
              <article className="service-card photo-editing">
                <div className="service-icon">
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
                <div className="service-content">
                  <h3>Photo Editing</h3>
                  <p>
                    {' '}
                    Expert photo retouching and enhancement services that
                    transform ordinary images into extraordinary visual assets
                    for your brand.
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                  <ul className="service-features">
                    <li>
                      <span>Professional retouching</span>
                    </li>
                    <li>
                      <span>Background removal &amp; replacement</span>
                    </li>
                    <li>
                      <span>Creative compositing</span>
                    </li>
                  </ul>
                </div>
                <div className="service-image">
                  <img
                    src="https://images.pexels.com/photos/7971537/pexels-photo-7971537.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                    alt="A woman using a computer for image editing in a bright, modern office setting."
                    loading="lazy"
                  />
                </div>
              </article>
              <article className="service-card design-services">
                <div className="service-icon">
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
                <div className="service-content">
                  <h3>Design Services</h3>
                  <p>
                    {' '}
                    Creative visual solutions including logos, marketing
                    materials, and brand identity design that establishes your
                    unique market presence.
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                  <ul className="service-features">
                    <li>
                      <span>Logo &amp; brand identity</span>
                    </li>
                    <li>
                      <span>Marketing materials</span>
                    </li>
                    <li>
                      <span>Digital asset creation</span>
                    </li>
                  </ul>
                </div>
                <div className="service-image">
                  <img
                    src="https://images.pexels.com/photos/29645160/pexels-photo-29645160.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                    alt="Close-up of a hand using a stylus on a digital tablet in a creative workspace."
                    loading="lazy"
                  />
                </div>
              </article>
              <article className="service-card social-media">
                <div className="service-icon">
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
                      d="M12 2v13m4-9l-4-4l-4 4m-4 6v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"
                    ></path>
                  </svg>
                </div>
                <div className="service-content">
                  <h3>Social Media Marketing</h3>
                  <p>
                    {' '}
                    Strategic social media content creation and marketing
                    campaigns designed to grow your online presence and engage
                    your audience effectively.
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                  <ul className="service-features">
                    <li>
                      <span>Content strategy &amp; planning</span>
                    </li>
                    <li>
                      <span>Social media graphics</span>
                    </li>
                    <li>
                      <span>Campaign management</span>
                    </li>
                  </ul>
                </div>
                <div className="service-image">
                  <img
                    src="https://images.pexels.com/photos/6883811/pexels-photo-6883811.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                    alt="A diverse team collaborates in a studio, setting up a video recording with professional equipment."
                    loading="lazy"
                  />
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="gallery-section">
          <div className="gallery-container">
            <div className="section-header">
              <h2 className="section-title">Featured Work</h2>
              <p className="section-subtitle">
                {' '}
                A showcase of visual storytelling and creative excellence
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
            </div>
            <div className="gallery-grid">
              <div className="gallery-item gallery-large">
                <img
                  src="https://images.pexels.com/photos/8102680/pexels-photo-8102680.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                  alt="Team of two professionals video editing in a modern setup with dual monitors."
                  loading="lazy"
                />
                <div className="gallery-overlay">
                  <div className="gallery-content">
                    <h4>Brand Video Campaign</h4>
                    <p>
                      {' '}
                      Complete video production and post-production for tech
                      startup
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </p>
                    <span className="gallery-category">Video Editing</span>
                  </div>
                </div>
              </div>
              <div className="gallery-item">
                <img
                  src="https://images.pexels.com/photos/6794963/pexels-photo-6794963.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                  alt="Contemporary studio interior with green screen, lighting, and seating. Ideal for creative projects."
                  loading="lazy"
                />
                <div className="gallery-overlay">
                  <div className="gallery-content">
                    <h4>Studio Setup Design</h4>
                    <span className="gallery-category">Design</span>
                  </div>
                </div>
              </div>
              <div className="gallery-item">
                <img
                  src="https://images.pexels.com/photos/7014872/pexels-photo-7014872.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                  alt="Crop anonymous female photographer wearing casual clothes looking through pictures in professional photo camera against white wall in light room"
                  loading="lazy"
                />
                <div className="gallery-overlay">
                  <div className="gallery-content">
                    <h4>Portrait Retouching</h4>
                    <span className="gallery-category">Photo Editing</span>
                  </div>
                </div>
              </div>
              <div className="gallery-item">
                <img
                  src="https://images.pexels.com/photos/9317525/pexels-photo-9317525.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                  alt="A workspace featuring a laptop editing a video, showcasing modern technology and video editing software."
                  loading="lazy"
                />
                <div className="gallery-overlay">
                  <div className="gallery-content">
                    <h4>Social Media Content</h4>
                    <span className="gallery-category">Social Media</span>
                  </div>
                </div>
              </div>
              <div className="gallery-item gallery-tall">
                <img
                  src="https://images.pexels.com/photos/34002328/pexels-photo-34002328.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                  alt="Video Editing Content Creation Workspace Studio Setup"
                  loading="lazy"
                />
                <div className="gallery-overlay">
                  <div className="gallery-content">
                    <h4>Creative Workspace</h4>
                    <p>Professional content creation environment</p>
                    <span className="gallery-category">Behind the Scenes</span>
                  </div>
                </div>
              </div>
              <div className="gallery-item">
                <img
                  src="https://images.pexels.com/photos/7014919/pexels-photo-7014919.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                  alt="A woman edits photos on her laptop in a cozy home office, surrounded by plants and photography equipment."
                  loading="lazy"
                />
                <div className="gallery-overlay">
                  <div className="gallery-content">
                    <h4>Remote Collaboration</h4>
                    <span className="gallery-category">Process</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="value-section">
          <div className="value-container">
            <div className="value-content">
              <div className="value-text">
                <h2 className="section-title">Why Choose Ogtay Novruzzada?</h2>
                <p className="section-subtitle">
                  {' '}
                  European-based expertise with a global creative perspective
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <div className="value-points">
                  <div className="value-point">
                    <div className="value-icon">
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
                          d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"
                        ></path>
                      </svg>
                    </div>
                    <div>
                      <h4>Premium Quality</h4>
                      <p>
                        {' '}
                        Professional-grade results that exceed expectations and
                        industry standards
                        <span
                          dangerouslySetInnerHTML={{
                            __html: ' ',
                          }}
                        />
                      </p>
                    </div>
                  </div>
                  <div className="value-point">
                    <div className="value-icon">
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
                          d="M20 6L9 17l-5-5"
                        ></path>
                      </svg>
                    </div>
                    <div>
                      <h4>Reliable Delivery</h4>
                      <p>
                        {' '}
                        On-time project completion with clear communication
                        throughout the process
                        <span
                          dangerouslySetInnerHTML={{
                            __html: ' ',
                          }}
                        />
                      </p>
                    </div>
                  </div>
                  <div className="value-point">
                    <div className="value-icon">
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
                    <div>
                      <h4>Creative Innovation</h4>
                      <p>
                        {' '}
                        Fresh perspectives and cutting-edge techniques that make
                        your brand stand out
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
              <div className="value-visual">
                <img
                  src="https://images.pexels.com/photos/8102691/pexels-photo-8102691.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                  alt="Two colleagues collaborating on video editing, analyzing color grading on dual monitors in a studio."
                  loading="lazy"
                />
                <div className="value-stats">
                  <div className="stat">
                    <span className="stat-number">5+</span>
                    <span className="stat-label">Years Experience</span>
                  </div>
                  <div className="stat">
                    <span className="stat-number">150+</span>
                    <span className="stat-label">Happy Clients</span>
                  </div>
                  <div className="stat">
                    <span className="stat-number">24/7</span>
                    <span className="stat-label">Support</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="cta-section">
          <div className="cta-container">
            <div className="cta-background">
              <video
                autoPlay="true"
                muted="true"
                loop="true"
                playsInline="true"
                src="https://videos.pexels.com/video-files/7679831/7679831-hd_1080_2048_25fps.mp4"
              ></video>
              <div className="cta-overlay"></div>
            </div>
            <div className="cta-content">
              <h2 className="section-title">
                Ready to Elevate Your Visual Story?
              </h2>
              <p className="section-subtitle">
                {' '}
                Let&apos;s collaborate to create something extraordinary that
                captures your brand&apos;s essence and engages your audience.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
              <div className="cta-actions">
                <button className="btn btn-primary btn-xl">
                  Start Your Project
                </button>
                <button className="btn btn-outline btn-xl">Get in Touch</button>
              </div>
              <div className="cta-contact">
                <p>Based in Europe • Available Worldwide</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer></Footer>
      <a href="https://play.teleporthq.io/signup">
        <div aria-label="Sign up to TeleportHQ" className="home-container21">
          <svg
            width="24"
            height="24"
            viewBox="0 0 19 21"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="home-icon40"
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
          <span className="home-text51">Built in TeleportHQ</span>
        </div>
      </a>
    </div>
  )
}

export default Home
