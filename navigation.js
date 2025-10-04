import React from 'react'

import Script from 'dangerous-html/react'

import './navigation.css'

const Navigation = (props) => {
  return (
    <div className="navigation-container1">
      <div className="navigation-container2">
        <div className="navigation-container3">
          <Script
            html={`<style>
@media (prefers-reduced-motion: reduce) {
.navigation, .navigation-logo, .navigation-logo-shape, .navigation-logo-accent, .navigation-toggle, .navigation-toggle-icon, .navigation-link, .navigation-link-effect, .navigation-menu, .navigation-overlay {
  transition: none;
}
}
</style>`}
          ></Script>
        </div>
      </div>
      <div className="navigation-container4">
        <div className="navigation-container5">
          <Script
            html={`<script defer data-name="navigation">
(function(){
  const navigationToggle = document.getElementById("navigationToggle")
  const navigationMenu = document.getElementById("navigationMenu")
  const navigationOverlay = document.getElementById("navigationOverlay")
  const navigationLinks = navigationMenu.querySelectorAll(".navigation-link")

  function toggleNavigation() {
    const isOpen = navigationToggle.getAttribute("aria-expanded") === "true"

    navigationToggle.setAttribute("aria-expanded", !isOpen)

    if (!isOpen) {
      navigationMenu.classList.add("navigation-menu-open")
      navigationOverlay.classList.add("navigation-overlay-visible")
      document.body.style.overflow = "hidden"
    } else {
      navigationMenu.classList.remove("navigation-menu-open")
      navigationOverlay.classList.remove("navigation-overlay-visible")
      document.body.style.overflow = ""
    }
  }

  function closeNavigation() {
    navigationToggle.setAttribute("aria-expanded", "false")
    navigationMenu.classList.remove("navigation-menu-open")
    navigationOverlay.classList.remove("navigation-overlay-visible")
    document.body.style.overflow = ""
  }

  navigationToggle.addEventListener("click", toggleNavigation)
  navigationOverlay.addEventListener("click", closeNavigation)

  navigationLinks.forEach((link) => {
    link.addEventListener("click", closeNavigation)
  })

  // Close navigation on escape key
  document.addEventListener("keydown", (e) => {
    if (
      e.key === "Escape" &&
      navigationToggle.getAttribute("aria-expanded") === "true"
    ) {
      closeNavigation()
    }
  })

  // Handle resize events
  window.addEventListener("resize", () => {
    if (window.innerWidth > 991) {
      closeNavigation()
    }
  })

  // Add scroll effect to navigation
  let lastScrollY = window.scrollY

  window.addEventListener("scroll", () => {
    const navigation = document.getElementById("navigation")
    const currentScrollY = window.scrollY

    if (currentScrollY > 100) {
      navigation.style.background =
        "color-mix(in srgb, var(--color-surface) 98%, transparent)"
      navigation.style.boxShadow = "var(--shadow-level-2)"
    } else {
      navigation.style.background =
        "color-mix(in srgb, var(--color-surface) 95%, transparent)"
      navigation.style.boxShadow = "none"
    }

    lastScrollY = currentScrollY
  })
})()
</script>`}
          ></Script>
        </div>
      </div>
      <nav id="navigation" className="navigation">
        <div className="navigation-container">
          <a href="/" id="navigationLogo">
            <div className="navigation-logo">
              <div className="navigation-logo-content">
                <div className="navigation-logo-icon">
                  <div className="navigation-logo-shape"></div>
                  <div className="navigation-logo-accent"></div>
                </div>
                <span className="navigation-logo-text">Ogtay Novruzzada</span>
              </div>
            </div>
          </a>
          <button
            id="navigationToggle"
            aria-label="Toggle navigation menu"
            aria-expanded="false"
            className="navigation-toggle"
          >
            <span className="navigation-navigation-toggle-icon1 navigation-toggle-menu">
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
                  d="M4 5h16M4 12h16M4 19h16"
                ></path>
              </svg>
            </span>
            <span className="navigation-navigation-toggle-icon2">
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
                  d="M18 6L6 18M6 6l12 12"
                ></path>
              </svg>
            </span>
          </button>
          <div id="navigationMenu" className="navigation-menu">
            <ul className="navigation-list">
              <li className="navigation-item">
                <a href="/portfolio">
                  <div className="navigation-link">
                    <span className="navigation-link-text">Portfolio</span>
                    <div className="navigation-link-effect"></div>
                  </div>
                </a>
              </li>
              <li className="navigation-item">
                <a href="/about">
                  <div className="navigation-link">
                    <span className="navigation-link-text">About</span>
                    <div className="navigation-link-effect"></div>
                  </div>
                </a>
              </li>
              <li className="navigation-item navigation-item-cta">
                <a href="#contact">
                  <div className="navigation-cta btn btn-primary">
                    <span>
                      {' '}
                      Get In Touch
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </div>
                </a>
              </li>
            </ul>
            <div id="navigationOverlay" className="navigation-overlay"></div>
          </div>
        </div>
      </nav>
    </div>
  )
}

export default Navigation
