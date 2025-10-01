// Animation JavaScript for Mai Daraja Global Website

document.addEventListener("DOMContentLoaded", () => {
  initializeScrollAnimations()
  initializeHoverAnimations()
  initializeCountUpAnimations()
  initializeProgressBars()
  initializeParallaxEffects()
})

// Scroll-triggered Animations
function initializeScrollAnimations() {
  const animatedElements = document.querySelectorAll("[data-aos]")

  if (animatedElements.length === 0) return

  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const element = entry.target
        const animationType = element.getAttribute("data-aos")
        const delay = element.getAttribute("data-aos-delay") || 0
        const duration = element.getAttribute("data-aos-duration") || 1000

        setTimeout(() => {
          element.classList.add("aos-animate")
          triggerAnimation(element, animationType)
        }, delay)

        animationObserver.unobserve(element)
      }
    })
  }, observerOptions)

  animatedElements.forEach((element) => {
    animationObserver.observe(element)
  })
}

// Trigger Animation
function triggerAnimation(element, animationType) {
  switch (animationType) {
    case "fade-up":
      element.style.transform = "translateY(0)"
      element.style.opacity = "1"
      break
    case "fade-down":
      element.style.transform = "translateY(0)"
      element.style.opacity = "1"
      break
    case "fade-left":
      element.style.transform = "translateX(0)"
      element.style.opacity = "1"
      break
    case "fade-right":
      element.style.transform = "translateX(0)"
      element.style.opacity = "1"
      break
    case "zoom-in":
      element.style.transform = "scale(1)"
      element.style.opacity = "1"
      break
    case "zoom-out":
      element.style.transform = "scale(1)"
      element.style.opacity = "1"
      break
    case "flip-left":
      element.style.transform = "rotateY(0)"
      element.style.opacity = "1"
      break
    case "flip-right":
      element.style.transform = "rotateY(0)"
      element.style.opacity = "1"
      break
    default:
      element.style.opacity = "1"
  }
}

// Hover Animations
function initializeHoverAnimations() {
  const hoverElements = document.querySelectorAll(".hover-lift, .hover-scale, .hover-rotate")

  hoverElements.forEach((element) => {
    element.addEventListener("mouseenter", function () {
      if (this.classList.contains("hover-lift")) {
        this.style.transform = "translateY(-10px)"
        this.style.boxShadow = "0 20px 40px rgba(0, 0, 0, 0.15)"
      }

      if (this.classList.contains("hover-scale")) {
        this.style.transform = "scale(1.05)"
      }

      if (this.classList.contains("hover-rotate")) {
        this.style.transform = "rotate(5deg)"
      }
    })

    element.addEventListener("mouseleave", function () {
      this.style.transform = ""
      this.style.boxShadow = ""
    })
  })
}

// Count Up Animations
function initializeCountUpAnimations() {
  const counters = document.querySelectorAll(".counter")

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const counter = entry.target
          const target = Number.parseInt(counter.getAttribute("data-target"))
          const duration = Number.parseInt(counter.getAttribute("data-duration")) || 2000
          const increment = target / (duration / 16) // 60fps

          let current = 0
          counter.textContent = "0"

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

  counters.forEach((counter) => {
    counterObserver.observe(counter)
  })
}

// Progress Bar Animations
function initializeProgressBars() {
  const progressBars = document.querySelectorAll(".progress-bar")

  const progressObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const progressBar = entry.target
          const progress = progressBar.querySelector(".progress-fill")
          const percentage = Number.parseInt(progressBar.getAttribute("data-percentage"))

          if (progress) {
            progress.style.width = "0%"

            setTimeout(() => {
              progress.style.transition = "width 2s ease-in-out"
              progress.style.width = percentage + "%"
            }, 100)
          }

          progressObserver.unobserve(progressBar)
        }
      })
    },
    { threshold: 0.5 },
  )

  progressBars.forEach((bar) => {
    progressObserver.observe(bar)
  })
}

// Parallax Effects
function initializeParallaxEffects() {
  const parallaxElements = document.querySelectorAll(".parallax")

  if (parallaxElements.length === 0) return

  function updateParallax() {
    const scrollTop = window.pageYOffset

    parallaxElements.forEach((element) => {
      const speed = Number.parseFloat(element.getAttribute("data-speed")) || 0.5
      const yPos = -(scrollTop * speed)
      element.style.transform = `translateY(${yPos}px)`
    })
  }

  // Throttle scroll events for performance
  let ticking = false

  function requestTick() {
    if (!ticking) {
      requestAnimationFrame(updateParallax)
      ticking = true
    }
  }

  function handleScroll() {
    ticking = false
    requestTick()
  }

  window.addEventListener("scroll", handleScroll)
}

// Stagger Animation
function staggerAnimation(elements, delay = 100) {
  elements.forEach((element, index) => {
    setTimeout(() => {
      element.classList.add("animate-fade-in")
    }, index * delay)
  })
}

// Text Animation (Typing Effect)
function typeWriter(element, text, speed = 100) {
  let i = 0
  element.textContent = ""

  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i)
      i++
      setTimeout(type, speed)
    }
  }

  type()
}

// Reveal Animation
function revealOnScroll(selector, animationClass = "animate-fade-in") {
  const elements = document.querySelectorAll(selector)

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add(animationClass)
          revealObserver.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.1 },
  )

  elements.forEach((element) => {
    revealObserver.observe(element)
  })
}

// Loading Animation
function showLoadingAnimation(element) {
  const spinner = document.createElement("div")
  spinner.className = "spinner"
  spinner.innerHTML = '<i class="ri-loader-4-line animate-spin"></i>'

  element.appendChild(spinner)

  return function hideLoading() {
    spinner.remove()
  }
}

// Smooth Reveal for Images
function initializeImageReveal() {
  const images = document.querySelectorAll("img[data-reveal]")

  const imageObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target
          img.style.opacity = "0"
          img.style.transform = "scale(1.1)"

          img.onload = () => {
            img.style.transition = "opacity 0.6s ease, transform 0.6s ease"
            img.style.opacity = "1"
            img.style.transform = "scale(1)"
          }

          // If image is already loaded
          if (img.complete) {
            img.onload()
          }

          imageObserver.unobserve(img)
        }
      })
    },
    { threshold: 0.1 },
  )

  images.forEach((img) => {
    imageObserver.observe(img)
  })
}

// Initialize image reveal
document.addEventListener("DOMContentLoaded", initializeImageReveal)

// Export functions
window.MaiDarajaAnimations = {
  initializeScrollAnimations,
  initializeHoverAnimations,
  initializeCountUpAnimations,
  initializeProgressBars,
  initializeParallaxEffects,
  staggerAnimation,
  typeWriter,
  revealOnScroll,
  showLoadingAnimation,
  initializeImageReveal,
}
