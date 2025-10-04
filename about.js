import React from 'react'

import Script from 'dangerous-html/react'
import { Helmet } from 'react-helmet'

import Navigation from '../components/navigation'
import Footer from '../components/footer'
import './about.css'

const About = (props) => {
  return (
    <div className="about-container1">
      <Helmet>
        <title>About - Intrepid Cavernous Rat</title>
        <meta property="og:title" content="About - Intrepid Cavernous Rat" />
      </Helmet>
      <Navigation></Navigation>
      <div className="about-container2">
        <div className="about-container3">
          <Script
            html={`<script defer data-name="about-page-animations">
(function(){
  // Intersection Observer for scroll-triggered animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  // Apply initial animation states and observe elements
  const animatedElements = document.querySelectorAll(
    ".tool-card, .highlight-card, .service-card, .contact-card, .workflow-card"
  )
  animatedElements.forEach((el, index) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(30px)"
    el.style.transition = \`all 0.6s cubic-bezier(0.4, 0, 0.2, 1) \${
      index * 0.1
    }s\`
    observer.observe(el)
  })

  // Portrait frame hover effect
  const portraitFrame = document.querySelector(".portrait-frame")
  if (portraitFrame) {
    portraitFrame.addEventListener("mouseenter", () => {
      portraitFrame.style.transform = "rotate(0deg) scale(1.02)"
    })

    portraitFrame.addEventListener("mouseleave", () => {
      portraitFrame.style.transform = "rotate(-2deg) scale(1)"
    })
  }

  // Parallax effect for approach section
  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset
    const rate = scrolled * -0.5
    const videoBackground = document.querySelector(".video-background")

    if (videoBackground) {
      videoBackground.style.transform = \`translateY(\${rate}px)\`
    }
  })

  // Tool cards hover sequence
  const toolCards = document.querySelectorAll(".tool-card")
  toolCards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      const icon = card.querySelector(".tool-icon")
      if (icon) {
        icon.style.transform = "scale(1.1) rotate(5deg)"
      }
    })

    card.addEventListener("mouseleave", () => {
      const icon = card.querySelector(".tool-icon")
      if (icon) {
        icon.style.transform = "scale(1) rotate(0deg)"
      }
    })
  })

  // Services cards morphing effect
  const serviceCards = document.querySelectorAll(".service-card")
  serviceCards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      card.style.borderRadius = "24px"
    })

    card.addEventListener("mouseleave", () => {
      card.style.borderRadius = "var(--border-radius-lg)"
    })
  })

  // Contact cards interactive animation
  const contactCards = document.querySelectorAll(".contact-card")
  contactCards.forEach((card, index) => {
    card.addEventListener("mouseenter", () => {
      card.style.transform = \`translateY(-6px) rotate(\${
        index % 2 === 0 ? "1deg" : "-1deg"
      })\`
    })

    card.addEventListener("mouseleave", () => {
      card.style.transform = "translateY(0) rotate(0deg)"
    })
  })
})()
</script>`}
          ></Script>
        </div>
      </div>
      <section className="intro-biography">
        <div className="intro-content">
          <div className="text-content">
            <h1 className="hero-title">Ogtay Novruzzada</h1>
            <p className="hero-subtitle">Graphic Designer &amp; Video editor</p>
            <div className="bio-text">
              <p className="section-content">
                {' '}
                At VisualCraftsman, design is storytelling sculpted in light and
                motion. Ogtay Novruzzada blends cinematic video craft with
                precision design to create visual identities and narratives that
                feel handcrafted, original, and unforgettable.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
              <p className="section-content">
                {' '}
                Ogtay is a European-based digital designer and video editor with
                a decade of professional experience crafting visuals for brands,
                cultural institutions, and creative collaborators. His work
                fuses editorial precision with artistic experimentation—clean
                composition, nuanced color, purposeful pacing.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
            </div>
          </div>
          <div className="portrait-frame">
            <img
              src="https://images.pexels.com/photos/4348079/pexels-photo-4348079.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
              alt="Artist in a creative studio engaged in sketching with various art supplies"
              className="portrait-image"
            />
            <div className="frame-accent"></div>
          </div>
          <div className="philosophy-card">
            <h3 className="section-subtitle">Core Philosophy</h3>
            <p className="section-content">
              {' '}
              Every frame should earn its place. Ogtay approaches projects like
              a curator and a maker—selecting elements that elevate meaning,
              removing what&apos;s unnecessary, and composing with intention so
              that images and motion not only capture attention but also deepen
              brand resonance.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
          </div>
        </div>
      </section>
      <section className="approach-workflow">
        <div className="video-background">
          <video
            autoPlay="true"
            muted="true"
            loop="true"
            src="https://videos.pexels.com/video-files/4463164/4463164-hd_1920_1080_25fps.mp4"
          ></video>
          <div className="video-overlay"></div>
        </div>
        <div className="approach-content">
          <div className="main-content">
            <h2 className="section-title">Approach &amp; Workflow</h2>
            <div className="workflow-grid">
              <div className="workflow-card discover">
                <h4>Discover</h4>
                <p>Brand immersion, audience pulse, creative brief</p>
              </div>
              <div className="workflow-card iterate">
                <h4>Iterate</h4>
                <p>Moodboards, rough cuts, visual experiments</p>
              </div>
              <div className="workflow-card refine">
                <h4>Refine</h4>
                <p>Color, sound design, typography, retouching</p>
              </div>
              <div className="workflow-card deliver">
                <h4>Deliver</h4>
                <p>Final assets, export variations, optimization</p>
              </div>
            </div>
          </div>
          <div className="philosophy-block">
            <h3 className="section-subtitle">Philosophy</h3>
            <p className="section-content">
              {' '}
              Ideas sculpted into motion. Every project begins with a single
              creative question—what will make this story unmistakably seen and
              felt? Ogtay transforms conceptual sparks into visual narratives
              that balance artistic daring with strategic clarity.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
          </div>
        </div>
      </section>
      <section className="tools-capabilities">
        <div className="tools-header">
          <h2 className="section-title">Tools &amp; Capabilities</h2>
          <p className="section-subtitle">
            {' '}
            Crafting Visual Narratives with Precision and Soul
            <span
              dangerouslySetInnerHTML={{
                __html: ' ',
              }}
            />
          </p>
        </div>
        <div className="tools-grid">
          <div className="tool-card video-card">
            <div className="tool-icon">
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
            <h3>Video &amp; Post-Production</h3>
            <p>
              {' '}
              Industry-standard pipelines for cinematic storytelling. DaVinci
              Resolve, Premiere Pro, After Effects for color grading, editing,
              and motion design.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
          </div>
          <div className="tool-card photo-card">
            <div className="tool-icon">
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
            <h3>Photo &amp; Retouching</h3>
            <p>
              {' '}
              Editorial-grade photo work using Photoshop and Lightroom.
              Frequency separation, compositing, and spectral retouching
              techniques.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
          </div>
          <div className="tool-card design-card">
            <div className="tool-icon">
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
                  <circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle>
                </g>
              </svg>
            </div>
            <h3>Design &amp; Branding</h3>
            <p>
              {' '}
              Visual identity crafted through Illustrator, InDesign, and
              Affinity Designer. Logo exploration, typography systems, and
              narrative-driven layouts.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
          </div>
          <div className="tool-card social-card">
            <div className="tool-icon">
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
            <h3>Social Media Strategy</h3>
            <p>
              {' '}
              Platform-savvy content production with analytics. Rapid-turnaround
              vertical edits, thumb-stopping thumbnails, and
              engagement-optimized campaigns.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
          </div>
        </div>
      </section>
      <section className="experience-highlights">
        <div className="experience-header">
          <h2 className="section-title">Selected Highlights</h2>
          <p className="section-subtitle">A curated lens on crafted impact</p>
        </div>
        <div className="highlights-grid">
          <div className="highlight-card ballet">
            <div className="highlight-image">
              <img
                src="https://images.pexels.com/photos/20617017/pexels-photo-20617017.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                alt="A graceful woman lying on the studio floor in a black dress, captured in a modern fashion photoshoot"
              />
            </div>
            <div className="highlight-content">
              <h3>Contemporary Ballet Company</h3>
              <p>
                {' '}
                Cinematic rebrand that increased ticket pre-sales by 38%.
                Atmospheric color grading and motion-driven typography became
                the visual language across all touchpoints.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
              <div className="outcome">
                <span>Ticket uplift: +38%</span>
              </div>
            </div>
          </div>
          <div className="highlight-card museum">
            <div className="highlight-image">
              <img
                src="https://images.pexels.com/photos/6765641/pexels-photo-6765641.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                alt="Elderly male fashion designer standing confidently in a stylish atelier"
              />
            </div>
            <div className="highlight-content">
              <h3>Heritage Museum Campaign</h3>
              <p>
                {' '}
                Restored archival footage for exhibition launch documentary.
                Delicate film restoration with hand-painted texture overlays
                honored historical voice.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
              <div className="outcome">
                <span>Bookings: +55%</span>
              </div>
            </div>
          </div>
          <div className="highlight-card fashion">
            <div className="highlight-image">
              <img
                src="https://images.pexels.com/photos/12432916/pexels-photo-12432916.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                alt="Young woman in fashion studio choosing stylish clothes from rack"
              />
            </div>
            <div className="highlight-content">
              <h3>Lifestyle Fashion Capsule</h3>
              <p>
                {' '}
                Product films and Instagram Reels with rhythm-driven cuts and
                expressive palettes. Doubled engagement and 22% conversion
                increase from social.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
              <div className="outcome">
                <span>Conversion: +22%</span>
              </div>
            </div>
          </div>
          <div className="highlight-card tech">
            <div className="highlight-image">
              <img
                src="https://images.pexels.com/photos/7652307/pexels-photo-7652307.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                alt="A thoughtful professional working on a laptop in a contemporary office space"
              />
            </div>
            <div className="highlight-content">
              <h3>Tech Startup Launch</h3>
              <p>
                {' '}
                Visual identity and explainer video for seed round
                presentations. Clean animations and confident visual tone
                secured strategic partnerships.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
              <div className="outcome">
                <span>Funding secured</span>
              </div>
            </div>
          </div>
          <div className="highlight-card culinary">
            <div className="highlight-image">
              <img
                src="https://images.pexels.com/photos/9849649/pexels-photo-9849649.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                alt="Portrait of a woman in a white dress standing in an indoor workspace"
              />
            </div>
            <div className="highlight-content">
              <h3>Culinary Documentary</h3>
              <p>
                {' '}
                Post-production and grade for food culture short selected by
                three international film festivals. Sensory-driven pacing with
                appetite-stimulating color.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
              <div className="outcome">
                <span>3 festival selections</span>
              </div>
            </div>
          </div>
          <div className="highlight-card industries">
            <div className="highlight-image">
              <img
                src="https://images.pexels.com/photos/7653770/pexels-photo-7653770.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                alt="A group of four young professionals collaborating in a contemporary office setting"
              />
            </div>
            <div className="highlight-content">
              <h3>Industries Collaborated</h3>
              <p>
                {' '}
                Arts &amp; Culture, Fashion &amp; Lifestyle, Heritage &amp;
                Museums, Technology Startups, Independent Filmmakers, and
                Social-first Brands.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
              <div className="outcome">
                <span>Cross-industry expertise</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="services-snapshot">
        <div className="services-header">
          <h2 className="section-title">Services Snapshot</h2>
        </div>
        <div className="services-grid2">
          <div className="service-card2 video-service">
            <div className="service-icon2">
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
                  <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"></path>
                  <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"></path>
                  <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"></path>
                </g>
              </svg>
            </div>
            <h3>Video Editing</h3>
            <p>
              {' '}
              Narrative-led edits that sculpt emotion and pace. Feature reels,
              brand films, social cuts and long-form post-production with
              cinematic color grading.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
          </div>
          <div className="service-card2 photo-service">
            <div className="service-icon2">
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
                  <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                  <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"></path>
                </g>
              </svg>
            </div>
            <h3>Photo Editing</h3>
            <p>
              {' '}
              High-end retouching and creative composites that elevate portraits
              and product imagery. Color storytelling and fine-detail
              restoration for editorial presentation.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
          </div>
          <div className="service-card2 design-service">
            <div className="service-icon2">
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
                  <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0a2.34 2.34 0 0 0 3.319 1.915a2.34 2.34 0 0 1 2.33 4.033a2.34 2.34 0 0 0 0 3.831a2.34 2.34 0 0 1-2.33 4.033a2.34 2.34 0 0 0-3.319 1.915a2.34 2.34 0 0 1-4.659 0a2.34 2.34 0 0 0-3.32-1.915a2.34 2.34 0 0 1-2.33-4.033a2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </g>
              </svg>
            </div>
            <h3>Design</h3>
            <p>
              {' '}
              Visual identities and brand assets that feel handcrafted. Logos,
              marketing materials, motion graphics and campaign visuals created
              with artistic voice.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
          </div>
          <div className="service-card2 social-service">
            <div className="service-icon2">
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
                  <rect width="20" height="14" x="2" y="3" rx="2"></rect>
                  <path d="M8 21h8m-4-4v4"></path>
                </g>
              </svg>
            </div>
            <h3>Social Media Marketing</h3>
            <p>
              {' '}
              Strategic content ecosystems that turn visuals into momentum.
              Platform-native content, editorial calendars, and aesthetic-first
              campaigns for engaged audiences.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
          </div>
        </div>
      </section>
      <section className="get-in-touch">
        <div className="contact-header">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Ready to craft something unforgettable?
          </p>
        </div>
        <div className="contact-grid1">
          <div className="contact-card availability">
            <div className="contact-icon1">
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
                  <path d="M12 6v6l4 2"></path>
                  <circle cx="12" cy="12" r="10"></circle>
                </g>
              </svg>
            </div>
            <h3>Availability</h3>
            <p>
              {' '}
              I accept select projects to ensure premium attention and
              exceptional results. Typical lead time varies—reach out for
              feasibility confirmation.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
          </div>
          <div className="contact-card process">
            <div className="contact-icon1">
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
            <h3>How to Start</h3>
            <p>
              <span>
                {' '}
                Send a project outline (goals, deliverables, references, budget
                range,
              </span>
              <br></br>
              <span>
                {' '}
                timeline). Use oktaynovruzzade01@gmail.com or the contact form
                for secure
              </span>
              <br></br>
              <span>
                {' '}
                uploads.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </span>
              Send a project outline (goals, deliverables, references, budget
              range, timeline). Use hello@visualcraftsman.com or the contact
              form for secure uploads.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
          </div>
          <div className="contact-card response">
            <h3>What to Expect</h3>
            <p>
              {' '}
              A concise reply within 48 hours with suggested next actions,
              tailored estimate, and proposed milestones. Initial creative brief
              and moodboard for vision alignment.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
            <button className="btn btn-primary">Start Your Project</button>
          </div>
        </div>
      </section>
      <Footer></Footer>
      <a href="https://play.teleporthq.io/signup">
        <div aria-label="Sign up to TeleportHQ" className="about-container4">
          <svg
            width="24"
            height="24"
            viewBox="0 0 19 21"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="about-icon54"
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
          <span className="about-text63">Built in TeleportHQ</span>
        </div>
      </a>
    </div>
  )
}

export default About
