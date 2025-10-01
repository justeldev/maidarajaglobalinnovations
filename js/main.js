// Main JavaScript for Mai Daraja Global Website

document.addEventListener("DOMContentLoaded", () => {
  // Initialize all components
  initializeHeader()
  initializeParticles()
  initializeScrollAnimations()
  initializeLightbox()
  initializeCounters()
  initializeTypingEffect()
  initializeTestimonialSlider()
  initializeFAQ()

  console.log("Mai Daraja Global website initialized successfully")
})

// Header Scroll Effect
function initializeHeader() {
  const header = document.getElementById("header")

  if (!header) return

  window.addEventListener("scroll", () => {
    if (window.scrollY > 100) {
      header.classList.add("header-scrolled")
    } else {
      header.classList.remove("header-scrolled")
    }
  })
}

// Particles.js Configuration
function initializeParticles() {
  const particlesContainer = document.getElementById("particles-js")

  if (!particlesContainer) return

  // Assuming particlesJS is imported or declared elsewhere
  const particlesJS = window.particlesJS

  if (typeof particlesJS === "undefined") return

  particlesJS("particles-js", {
    particles: {
      number: {
        value: 80,
        density: {
          enable: true,
          value_area: 800,
        },
      },
      color: {
        value: "#ffffff",
      },
      shape: {
        type: "circle",
        stroke: {
          width: 0,
          color: "#000000",
        },
      },
      opacity: {
        value: 0.5,
        random: false,
        anim: {
          enable: false,
          speed: 1,
          opacity_min: 0.1,
          sync: false,
        },
      },
      size: {
        value: 3,
        random: true,
        anim: {
          enable: false,
          speed: 40,
          size_min: 0.1,
          sync: false,
        },
      },
      line_linked: {
        enable: true,
        distance: 150,
        color: "#ffffff",
        opacity: 0.4,
        width: 1,
      },
      move: {
        enable: true,
        speed: 6,
        direction: "none",
        random: false,
        straight: false,
        out_mode: "out",
        bounce: false,
        attract: {
          enable: false,
          rotateX: 600,
          rotateY: 1200,
        },
      },
    },
    interactivity: {
      detect_on: "canvas",
      events: {
        onhover: {
          enable: true,
          mode: "repulse",
        },
        onclick: {
          enable: true,
          mode: "push",
        },
        resize: true,
      },
      modes: {
        grab: {
          distance: 400,
          line_linked: {
            opacity: 1,
          },
        },
        bubble: {
          distance: 400,
          size: 40,
          duration: 2,
          opacity: 8,
          speed: 3,
        },
        repulse: {
          distance: 200,
          duration: 0.4,
        },
        push: {
          particles_nb: 4,
        },
        remove: {
          particles_nb: 2,
        },
      },
    },
    retina_detect: true,
  })
}

function initializeTestimonialSlider() {
  const track = document.getElementById("testimonialTrack")
  const prevBtn = document.querySelector(".testimonial-prev")
  const nextBtn = document.querySelector(".testimonial-next")
  const dots = document.querySelectorAll(".testimonial-dot")

  if (!track || !prevBtn || !nextBtn) return

  let currentSlide = 0
  const totalSlides = 3

  function updateSlider() {
    track.style.transform = `translateX(-${currentSlide * 100}%)`

    // Update dots
    dots.forEach((dot, index) => {
      if (index === currentSlide) {
        dot.classList.add("bg-primary-blue", "opacity-100")
        dot.classList.remove("bg-gray-300")
      } else {
        dot.classList.add("bg-gray-300")
        dot.classList.remove("bg-primary-blue", "opacity-100")
      }
    })
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides
    updateSlider()
  }

  function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides
    updateSlider()
  }

  // Event listeners
  nextBtn.addEventListener("click", nextSlide)
  prevBtn.addEventListener("click", prevSlide)

  // Dot navigation
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      currentSlide = index
      updateSlider()
    })
  })

  // Auto-play
  setInterval(nextSlide, 5000)
}

function initializeFAQ() {
  const faqQuestions = document.querySelectorAll(".faq-question")

  faqQuestions.forEach((question) => {
    question.addEventListener("click", () => {
      const faqItem = question.parentElement
      const answer = faqItem.querySelector(".faq-answer")
      const icon = question.querySelector(".faq-icon")

      // Toggle answer visibility
      if (answer.classList.contains("hidden")) {
        answer.classList.remove("hidden")
        icon.classList.add("rotate-45")
      } else {
        answer.classList.add("hidden")
        icon.classList.remove("rotate-45")
      }
    })
  })
}

// Scroll Animations
function initializeScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-fade-in")
        observer.unobserve(entry.target)
      }
    })
  }, observerOptions)

  // Observe elements for animation
  const animateElements = document.querySelectorAll(".animate-on-scroll")
  animateElements.forEach((el) => observer.observe(el))
}

// GLightbox Initialization
function initializeLightbox() {
  // Assuming GLightbox is imported or declared elsewhere
  const GLightbox = window.GLightbox

  if (typeof GLightbox !== "undefined") {
    const lightbox = GLightbox({
      touchNavigation: true,
      loop: true,
      autoplayVideos: true,
    })
  }
}

// Counter Animation
function initializeCounters() {
  const counters = document.querySelectorAll(".counter")

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const counter = entry.target
          const target = Number.parseInt(counter.getAttribute("data-target"))
          const duration = 2000 // 2 seconds
          const increment = target / (duration / 16) // 60fps
          let current = 0

          const updateCounter = () => {
            current += increment
            if (current < target) {
              counter.textContent = Math.floor(current)
              requestAnimationFrame(updateCounter)
            } else {
              counter.textContent = target
            }
          }

          updateCounter()
          counterObserver.unobserve(counter)
        }
      })
    },
    { threshold: 0.5 },
  )

  counters.forEach((counter) => counterObserver.observe(counter))
}

// Typing Effect
function initializeTypingEffect() {
  const typingElements = document.querySelectorAll(".typing-effect")

  typingElements.forEach((element) => {
    const text = element.textContent
    element.textContent = ""

    let i = 0
    const typeWriter = () => {
      if (i < text.length) {
        element.textContent += text.charAt(i)
        i++
        setTimeout(typeWriter, 100)
      }
    }

    // Start typing when element is visible
    const typingObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(typeWriter, 500)
            typingObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.5 },
    )

    typingObserver.observe(element)
  })
}

// Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Utility Functions
function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

function throttle(func, limit) {
  let inThrottle
  return function () {
    const args = arguments

    if (!inThrottle) {
      func.apply(this, args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

// Performance Optimization
const debouncedResize = debounce(() => {
  // Handle resize events
  console.log("Window resized")
}, 250)

window.addEventListener("resize", debouncedResize)

// Error Handling
window.addEventListener("error", (e) => {
  console.error("JavaScript error:", e.error)
})

// Export functions for use in other modules
window.MaiDaraja = {
  initializeHeader,
  initializeParticles,
  initializeScrollAnimations,
  initializeLightbox,
  initializeCounters,
  initializeTypingEffect,
  initializeTestimonialSlider,
  initializeFAQ,
  debounce,
  throttle,
}
