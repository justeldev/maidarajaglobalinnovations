// Mobile Menu JavaScript for Mai Daraja Global Website

document.addEventListener("DOMContentLoaded", () => {
  initializeMobileMenu()
  initializeDropdowns()
})

// Mobile Menu Functionality
function initializeMobileMenu() {
  const mobileMenuBtn = document.getElementById("mobile-menu-btn")
  const mobileMenu = document.getElementById("mobile-menu")
  const menuIcon = mobileMenuBtn?.querySelector("i")

  if (!mobileMenuBtn || !mobileMenu) return

  let isMenuOpen = false

  mobileMenuBtn.addEventListener("click", () => {
    isMenuOpen = !isMenuOpen

    if (isMenuOpen) {
      mobileMenu.classList.remove("hidden")
      mobileMenu.classList.add("animate-slide-down")
      menuIcon.classList.remove("ri-menu-line")
      menuIcon.classList.add("ri-close-line")
      document.body.style.overflow = "hidden"
    } else {
      mobileMenu.classList.add("hidden")
      mobileMenu.classList.remove("animate-slide-down")
      menuIcon.classList.remove("ri-close-line")
      menuIcon.classList.add("ri-menu-line")
      document.body.style.overflow = ""
    }
  })

  // Close menu when clicking on links
  const mobileMenuLinks = mobileMenu.querySelectorAll("a")
  mobileMenuLinks.forEach((link) => {
    link.addEventListener("click", () => {
      isMenuOpen = false
      mobileMenu.classList.add("hidden")
      mobileMenu.classList.remove("animate-slide-down")
      menuIcon.classList.remove("ri-close-line")
      menuIcon.classList.add("ri-menu-line")
      document.body.style.overflow = ""
    })
  })

  // Close menu when clicking outside
  document.addEventListener("click", (e) => {
    if (isMenuOpen && !mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
      isMenuOpen = false
      mobileMenu.classList.add("hidden")
      mobileMenu.classList.remove("animate-slide-down")
      menuIcon.classList.remove("ri-close-line")
      menuIcon.classList.add("ri-menu-line")
      document.body.style.overflow = ""
    }
  })

  // Close menu on escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isMenuOpen) {
      isMenuOpen = false
      mobileMenu.classList.add("hidden")
      mobileMenu.classList.remove("animate-slide-down")
      menuIcon.classList.remove("ri-close-line")
      menuIcon.classList.add("ri-menu-line")
      document.body.style.overflow = ""
    }
  })
}

// Dropdown Menu Functionality
function initializeDropdowns() {
  const dropdownTriggers = document.querySelectorAll(".dropdown-trigger")

  dropdownTriggers.forEach((trigger) => {
    const dropdown = trigger.nextElementSibling

    if (!dropdown || !dropdown.classList.contains("dropdown-menu")) return

    let isDropdownOpen = false

    trigger.addEventListener("click", (e) => {
      e.preventDefault()
      isDropdownOpen = !isDropdownOpen

      if (isDropdownOpen) {
        dropdown.classList.remove("hidden")
        dropdown.classList.add("animate-fade-in")
        trigger.setAttribute("aria-expanded", "true")
      } else {
        dropdown.classList.add("hidden")
        dropdown.classList.remove("animate-fade-in")
        trigger.setAttribute("aria-expanded", "false")
      }
    })

    // Close dropdown when clicking outside
    document.addEventListener("click", (e) => {
      if (isDropdownOpen && !trigger.contains(e.target) && !dropdown.contains(e.target)) {
        isDropdownOpen = false
        dropdown.classList.add("hidden")
        dropdown.classList.remove("animate-fade-in")
        trigger.setAttribute("aria-expanded", "false")
      }
    })
  })
}

// Active Menu Item Highlighting
function highlightActiveMenuItem() {
  const currentPath = window.location.pathname
  const menuLinks = document.querySelectorAll("nav a")

  menuLinks.forEach((link) => {
    const linkPath = new URL(link.href).pathname

    if (linkPath === currentPath) {
      link.classList.add("active")
      link.setAttribute("aria-current", "page")
    } else {
      link.classList.remove("active")
      link.removeAttribute("aria-current")
    }
  })
}

// Initialize active menu highlighting
document.addEventListener("DOMContentLoaded", highlightActiveMenuItem)

// Smooth scroll for navigation links
function initializeSmoothScroll() {
  const navLinks = document.querySelectorAll('nav a[href^="#"]')

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()

      const targetId = this.getAttribute("href").substring(1)
      const targetElement = document.getElementById(targetId)

      if (targetElement) {
        const headerHeight = document.getElementById("header")?.offsetHeight || 0
        const targetPosition = targetElement.offsetTop - headerHeight - 20

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        })
      }
    })
  })
}

// Initialize smooth scroll
document.addEventListener("DOMContentLoaded", initializeSmoothScroll)

// Export functions
window.MaiDarajaMenu = {
  initializeMobileMenu,
  initializeDropdowns,
  highlightActiveMenuItem,
  initializeSmoothScroll,
}
