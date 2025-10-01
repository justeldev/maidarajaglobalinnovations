// Utility functions for Mai Daraja Global website

const MDGUtils = {
  // DOM manipulation utilities
  dom: {
    // Get element by ID
    get: (id) => document.getElementById(id),

    // Get elements by class name
    getByClass: (className) => document.getElementsByClassName(className),

    // Query selector
    query: (selector) => document.querySelector(selector),

    // Query selector all
    queryAll: (selector) => document.querySelectorAll(selector),

    // Create element with attributes
    create: (tag, attributes = {}, content = "") => {
      const element = document.createElement(tag)
      Object.keys(attributes).forEach((key) => {
        element.setAttribute(key, attributes[key])
      })
      if (content) element.textContent = content
      return element
    },

    // Add class to element
    addClass: (element, className) => {
      if (element) element.classList.add(className)
    },

    // Remove class from element
    removeClass: (element, className) => {
      if (element) element.classList.remove(className)
    },

    // Toggle class on element
    toggleClass: (element, className) => {
      if (element) element.classList.toggle(className)
    },
  },

  // Validation utilities
  validation: {
    // Email validation
    isValidEmail: (email) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      return emailRegex.test(email)
    },

    // Phone validation
    isValidPhone: (phone) => {
      const phoneRegex = /^[+]?[1-9][\d]{0,15}$/
      return phoneRegex.test(phone.replace(/[\s\-$$$$]/g, ""))
    },

    // Required field validation
    isRequired: (value) => {
      return value && value.trim() !== ""
    },

    // Minimum length validation
    minLength: (value, min) => {
      return value && value.length >= min
    },

    // Maximum length validation
    maxLength: (value, max) => {
      return value && value.length <= max
    },
  },

  // Formatting utilities
  format: {
    // Format numbers with commas
    number: (num) => {
      return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")
    },

    // Format currency
    currency: (amount, currency = "GHS") => {
      return new Intl.NumberFormat("en-GH", {
        style: "currency",
        currency: currency,
      }).format(amount)
    },

    // Format date
    date: (date, options = {}) => {
      const defaultOptions = {
        year: "numeric",
        month: "long",
        day: "numeric",
      }
      return new Intl.DateTimeFormat("en-GH", { ...defaultOptions, ...options }).format(new Date(date))
    },

    // Format phone number
    phone: (phone) => {
      const cleaned = phone.replace(/\D/g, "")
      const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/)
      if (match) {
        return `(${match[1]}) ${match[2]}-${match[3]}`
      }
      return phone
    },

    // Truncate text
    truncate: (text, length = 100, suffix = "...") => {
      if (text.length <= length) return text
      return text.substring(0, length) + suffix
    },
  },

  // Browser and device utilities
  device: {
    // Check if mobile device
    isMobile: () => {
      return window.innerWidth <= 768
    },

    // Check if tablet device
    isTablet: () => {
      return window.innerWidth > 768 && window.innerWidth <= 1024
    },

    // Check if desktop device
    isDesktop: () => {
      return window.innerWidth > 1024
    },

    // Get viewport dimensions
    getViewport: () => {
      return {
        width: Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0),
        height: Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0),
      }
    },

    // Check if element is in viewport
    isInViewport: (element) => {
      const rect = element.getBoundingClientRect()
      return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
      )
    },
  },

  // Performance utilities
  performance: {
    // Debounce function
    debounce: (func, wait, immediate = false) => {
      let timeout
      return function executedFunction(...args) {
        const later = () => {
          timeout = null
          if (!immediate) func(...args)
        }
        const callNow = immediate && !timeout
        clearTimeout(timeout)
        timeout = setTimeout(later, wait)
        if (callNow) func(...args)
      }
    },

    // Throttle function
    throttle: (func, limit) => {
      let inThrottle
      return function () {
        const args = arguments
        
        if (!inThrottle) {
          func.apply(this, args)
          inThrottle = true
          setTimeout(() => (inThrottle = false), limit)
        }
      }
    },

    // Lazy load images
    lazyLoadImages: () => {
      const images = document.querySelectorAll("img[data-src]")
      const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target
            img.src = img.dataset.src
            img.classList.remove("lazy")
            imageObserver.unobserve(img)
          }
        })
      })

      images.forEach((img) => imageObserver.observe(img))
    },
  },

  // Storage utilities
  storage: {
    // Local storage
    set: (key, value) => {
      try {
        localStorage.setItem(key, JSON.stringify(value))
        return true
      } catch (e) {
        console.error("Error saving to localStorage:", e)
        return false
      }
    },

    get: (key, defaultValue = null) => {
      try {
        const item = localStorage.getItem(key)
        return item ? JSON.parse(item) : defaultValue
      } catch (e) {
        console.error("Error reading from localStorage:", e)
        return defaultValue
      }
    },

    remove: (key) => {
      try {
        localStorage.removeItem(key)
        return true
      } catch (e) {
        console.error("Error removing from localStorage:", e)
        return false
      }
    },

    clear: () => {
      try {
        localStorage.clear()
        return true
      } catch (e) {
        console.error("Error clearing localStorage:", e)
        return false
      }
    },
  },

  // URL utilities
  url: {
    // Get URL parameters
    getParams: () => {
      const params = new URLSearchParams(window.location.search)
      const result = {}
      for (const [key, value] of params) {
        result[key] = value
      }
      return result
    },

    // Get specific URL parameter
    getParam: (name, defaultValue = null) => {
      const params = new URLSearchParams(window.location.search)
      return params.get(name) || defaultValue
    },

    // Update URL parameter
    setParam: (name, value) => {
      const url = new URL(window.location)
      url.searchParams.set(name, value)
      window.history.pushState({}, "", url)
    },

    // Remove URL parameter
    removeParam: (name) => {
      const url = new URL(window.location)
      url.searchParams.delete(name)
      window.history.pushState({}, "", url)
    },
  },

  // Animation utilities
  animation: {
    // Smooth scroll to element
    scrollTo: (element, offset = 0) => {
      const targetPosition = element.offsetTop - offset
      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      })
    },

    // Fade in element
    fadeIn: (element, duration = 300) => {
      element.style.opacity = "0"
      element.style.display = "block"

      const start = performance.now()

      function animate(currentTime) {
        const elapsed = currentTime - start
        const progress = Math.min(elapsed / duration, 1)

        element.style.opacity = progress

        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }

      requestAnimationFrame(animate)
    },

    // Fade out element
    fadeOut: (element, duration = 300) => {
      const start = performance.now()
      const startOpacity = Number.parseFloat(getComputedStyle(element).opacity)

      function animate(currentTime) {
        const elapsed = currentTime - start
        const progress = Math.min(elapsed / duration, 1)

        element.style.opacity = startOpacity * (1 - progress)

        if (progress < 1) {
          requestAnimationFrame(animate)
        } else {
          element.style.display = "none"
        }
      }

      requestAnimationFrame(animate)
    },
  },

  // Event utilities
  events: {
    // Add event listener with options
    on: (element, event, handler, options = {}) => {
      element.addEventListener(event, handler, options)
    },

    // Remove event listener
    off: (element, event, handler) => {
      element.removeEventListener(event, handler)
    },

    // Trigger custom event
    trigger: (element, eventName, data = {}) => {
      const event = new CustomEvent(eventName, { detail: data })
      element.dispatchEvent(event)
    },

    // Wait for DOM content loaded
    ready: (callback) => {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", callback)
      } else {
        callback()
      }
    },
  },
}

// Make utilities available globally
window.MDGUtils = MDGUtils

// Initialize utilities when DOM is ready
MDGUtils.events.ready(() => {
  console.log("MDG Utilities initialized")

  // Initialize lazy loading
  MDGUtils.performance.lazyLoadImages()

  // Add utility classes to body for device detection
  if (MDGUtils.device.isMobile()) {
    document.body.classList.add("is-mobile")
  } else if (MDGUtils.device.isTablet()) {
    document.body.classList.add("is-tablet")
  } else {
    document.body.classList.add("is-desktop")
  }
})
