import React from 'react'

import Script from 'dangerous-html/react'

import './footer.css'

const Footer = (props) => {
  return (
    <div className="footer-container10">
      <div className="footer-container11">
        <div className="footer-container12">
          <Script
            html={`<style>
        @keyframes float-1 {0%,100% {transform: translate(0, 0) rotate(0deg);}
25% {transform: translate(20px, -30px) rotate(90deg);}
50% {transform: translate(-10px, -20px) rotate(180deg);}
75% {transform: translate(-30px, 10px) rotate(270deg);}}@keyframes float-2 {0%,100% {transform: translate(0, 0) rotate(0deg);}
25% {transform: translate(-25px, 20px) rotate(-90deg);}
50% {transform: translate(15px, 30px) rotate(-180deg);}
75% {transform: translate(25px, -15px) rotate(-270deg);}}@keyframes pattern-drift {0% {transform: translate(0, 0);}
100% {transform: translate(60px, 60px);}}
        </style> `}
          ></Script>
        </div>
      </div>
      <div className="footer-container13">
        <div className="footer-container14">
          <Script
            html={`<style>
@media (prefers-reduced-motion: reduce) {
.footer-logo-icon, .footer-service-item, .footer-nav-list li a, .footer-contact-item, .footer-social-link, .footer-gradient-orb, .footer-pattern {
  animation: none;
  transition: none;
}
.footer-service-item:hover, .footer-nav-list li a:hover, .footer-contact-item:hover, .footer-social-link:hover {
  transform: none;
}
}
</style>`}
          ></Script>
        </div>
      </div>
      <div className="footer-container15">
        <div className="footer-container16">
          <Script
            html={`<script defer data-name="footer">
(function(){
  // Enhanced footer interactions
  document.addEventListener("DOMContentLoaded", function () {
    const footer = document.querySelector(".footer")
    const socialLinks = document.querySelectorAll(".footer-social-link")
    const serviceItems = document.querySelectorAll(".footer-service-item")
    const contactItems = document.querySelectorAll(".footer-contact-item")

    // Intersection Observer for footer animation
    const footerObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1"
            entry.target.style.transform = "translateY(0)"
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: "50px",
      }
    )

    if (footer) {
      footer.style.opacity = "0"
      footer.style.transform = "translateY(30px)"
      footer.style.transition = "all 0.8s ease-out"
      footerObserver.observe(footer)
    }

    // Enhanced social link interactions
    socialLinks.forEach((link, index) => {
      link.addEventListener("mouseenter", function () {
        // Add ripple effect
        const ripple = document.createElement("div")
        ripple.style.cssText = \`
        position: absolute;
        top: 50%;
        left: 50%;
        width: 0;
        height: 0;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.1);
        transform: translate(-50%, -50%);
        animation: ripple 0.6s linear;
        pointer-events: none;
        z-index: 1;
      \`

        const keyframes = \`
        @keyframes ripple {
          to {
            width: 60px;
            height: 60px;
            opacity: 0;
          }
        }
      \`

        if (!document.querySelector("#ripple-keyframes")) {
          const style = document.createElement("style")
          style.id = "ripple-keyframes"
          style.textContent = keyframes
          document.head.appendChild(style)
        }

        this.appendChild(ripple)

        setTimeout(() => {
          if (ripple.parentNode) {
            ripple.parentNode.removeChild(ripple)
          }
        }, 600)
      })

      // Staggered animation for social links
      link.style.animationDelay = \`\${index * 0.1}s\`
    })

    // Service items hover effects
    serviceItems.forEach((item, index) => {
      item.addEventListener("mouseenter", function () {
        const icon = this.querySelector(".footer-service-icon")
        if (icon) {
          icon.style.transform = "scale(1.2) rotate(10deg)"
        }
      })

      item.addEventListener("mouseleave", function () {
        const icon = this.querySelector(".footer-service-icon")
        if (icon) {
          icon.style.transform = "scale(1) rotate(0deg)"
        }
      })
    })

    // Contact items interaction
    contactItems.forEach((item) => {
      item.addEventListener("click", function (e) {
        // Add click feedback
        this.style.transform = "scale(0.98)"
        setTimeout(() => {
          this.style.transform = "translateY(-2px)"
        }, 150)
      })
    })

    // Logo icon rotation on scroll
    const logoIcon = document.querySelector(".footer-logo-icon")
    let scrollTimeout

    if (logoIcon) {
      window.addEventListener("scroll", function () {
        logoIcon.style.transform = "rotate(15deg) scale(1.05)"

        clearTimeout(scrollTimeout)
        scrollTimeout = setTimeout(() => {
          logoIcon.style.transform = "rotate(-15deg) scale(1)"
        }, 150)
      })
    }

    // Navigation links enhanced feedback
    const navLinks = document.querySelectorAll(".footer-nav-list li a")
    navLinks.forEach((link) => {
      link.addEventListener("click", function (e) {
        // Create a temporary highlight effect
        const highlight = document.createElement("span")
        highlight.style.cssText = \`
        position: absolute;
        left: -20px;
        top: 0;
        bottom: 0;
        width: 4px;
        background: var(--color-accent);
        border-radius: 2px;
        animation: highlight-pulse 0.5s ease-out;
        pointer-events: none;
      \`

        const highlightKeyframes = \`
        @keyframes highlight-pulse {
          0% { opacity: 0; transform: scaleY(0); }
          50% { opacity: 1; transform: scaleY(1); }
          100% { opacity: 0; transform: scaleY(1); }
        }
      \`

        if (!document.querySelector("#highlight-keyframes")) {
          const style = document.createElement("style")
          style.id = "highlight-keyframes"
          style.textContent = highlightKeyframes
          document.head.appendChild(style)
        }

        this.style.position = "relative"
        this.appendChild(highlight)

        setTimeout(() => {
          if (highlight.parentNode) {
            highlight.parentNode.removeChild(highlight)
          }
        }, 500)
      })
    })

    // Smooth reveal animation for footer sections
    const footerSections = document.querySelectorAll(
      ".footer-brand, .footer-nav-section, .footer-contact"
    )
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.style.opacity = "1"
              entry.target.style.transform = "translateY(0)"
            }, index * 200)
          }
        })
      },
      {
        threshold: 0.2,
        rootMargin: "30px",
      }
    )

    footerSections.forEach((section) => {
      section.style.opacity = "0"
      section.style.transform = "translateY(20px)"
      section.style.transition = "all 0.6s ease-out"
      sectionObserver.observe(section)
    })
  })
})()
</script>`}
          ></Script>
        </div>
      </div>
      <footer className="footer">
        <div className="footer-background">
          <div className="footer-background-image"></div>
          <div className="footer-background-overlay"></div>
        </div>
        <div className="footer-container">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="footer-footer-brand-logo footer-brand-logo">
                <div className="footer-logo-icon">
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
                <h3 className="footer-footer-brand-name footer-brand-name">
                  Ogtay Novruzzada
                </h3>
              </div>
              <p className="footer-brand-description">
                {' '}
                Professional digital designer and video editor creating stunning
                visuals and compelling videos that effectively tell brand
                stories.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
              <div className="footer-services">
                <div className="footer-service-item">
                  <div className="footer-service-icon">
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
                  <span>Video Editing</span>
                </div>
                <div className="footer-service-item">
                  <div className="footer-service-icon">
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
                  <span>Photo Editing</span>
                </div>
                <div className="footer-service-item">
                  <div className="footer-service-icon">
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
                  <span>Design Services</span>
                </div>
                <div className="footer-service-item">
                  <div className="footer-service-icon">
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
                        <path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"></path>
                        <path d="M6 14a12 12 0 0 0 2.4 7.2a2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14M8 6v8"></path>
                      </g>
                    </svg>
                  </div>
                  <span>Social Media Marketing</span>
                </div>
              </div>
            </div>
            <div className="footer-nav">
              <div className="footer-nav-section">
                <h4 className="footer-nav-title">Navigate</h4>
                <ul className="footer-nav-list">
                  <li>
                    <a href="/">
                      <div>
                        <span>Homepage</span>
                      </div>
                    </a>
                  </li>
                  <li>
                    <a href="/portfolio">
                      <div>
                        <span>Portfolio</span>
                      </div>
                    </a>
                  </li>
                  <li>
                    <a href="/about">
                      <div>
                        <span>About</span>
                      </div>
                    </a>
                  </li>
                </ul>
              </div>
              <div className="footer-nav-section">
                <h4 className="footer-nav-title">Services</h4>
                <ul className="footer-nav-list">
                  <li>
                    <a href="#video-editing">
                      <div>
                        <span>Video Editing</span>
                      </div>
                    </a>
                  </li>
                  <li>
                    <a href="#photo-editing">
                      <div>
                        <span>Photo Editing</span>
                      </div>
                    </a>
                  </li>
                  <li>
                    <a href="#design-services">
                      <div>
                        <span>Design Services</span>
                      </div>
                    </a>
                  </li>
                  <li>
                    <a href="#social-media">
                      <div>
                        <span>Social Media Marketing</span>
                      </div>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="footer-contact">
              <h4 className="footer-contact-title">
                Let&apos;s Create Together
              </h4>
              <div className="footer-contact-info">
                <a href="mailto:hello@visualcraftsman.com?subject=">
                  <div className="footer-contact-item">
                    <div className="footer-contact-icon">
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
                          <rect
                            width="20"
                            height="16"
                            x="2"
                            y="4"
                            rx="2"
                          ></rect>
                        </g>
                      </svg>
                    </div>
                    <span>oktaynovruzzade01@gmail.com</span>
                  </div>
                </a>
                <a href="tel:+1234567890">
                  <div className="footer-contact-item">
                    <div className="footer-contact-icon">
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
                    <span>+37129816191</span>
                  </div>
                </a>
              </div>
              <div className="footer-social">
                <h5 className="footer-social-title">Follow the Journey</h5>
                <div className="footer-social-links">
                  <a
                    href="https://www.instagram.com/novruzzadas?igsh=eDZxdGF1MXlraHF2"
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <div aria-label="Instagram" className="footer-social-link">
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
                          <rect
                            width="20"
                            height="20"
                            x="2"
                            y="2"
                            rx="5"
                            ry="5"
                          ></rect>
                          <path d="M16 11.37A4 4 0 1 1 12.63 8A4 4 0 0 1 16 11.37m1.5-4.87h.01"></path>
                        </g>
                      </svg>
                    </div>
                  </a>
                  <a href="https://linkedin.com/in/ogtaynovruzzada">
                    <div aria-label="LinkedIn" className="footer-social-link">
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
                          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2a2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6M2 9h4v12H2z"></path>
                          <circle cx="4" cy="4" r="2"></circle>
                        </g>
                      </svg>
                    </div>
                  </a>
                  <a href="https://behance.net/visualcraftsman">
                    <div aria-label="Behance" className="footer-social-link">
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
                          d="M3 18V6h4.5a3 3 0 0 1 0 6a3 3 0 0 1 0 6zm0-6h4.5m6.5 1h7a3.5 3.5 0 0 0-7 0v2a3.5 3.5 0 0 0 6.64 1M16 6h3"
                        ></path>
                      </svg>
                    </div>
                  </a>
                  <a href="https://dribbble.com/visualcraftsman">
                    <div aria-label="Dribbble" className="footer-social-link">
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
                          <circle cx="12" cy="12" r="10"></circle>
                          <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94m19.5 1.9c-6.62-1.41-12.14 1-16.38 6.32"></path>
                          <path d="M8.56 2.75c4.37 6 6 9.42 8 17.72"></path>
                        </g>
                      </svg>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="footer-bottom-content">
              <p className="footer-copyright">
                {' '}
                &amp;copy; 2025 VisualCraftsman. All rights reserved.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
              <div className="footer-legal">
                <a href="/privacy">
                  <div>
                    <span>Privacy Policy</span>
                  </div>
                </a>
                <a href="/terms">
                  <div>
                    <span>Terms of Service</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-decorative">
          <div className="footer-gradient-orb footer-gradient-orb--1"></div>
          <div className="footer-gradient-orb footer-gradient-orb--2"></div>
          <div className="footer-pattern"></div>
        </div>
      </footer>
    </div>
  )
}

export default Footer
