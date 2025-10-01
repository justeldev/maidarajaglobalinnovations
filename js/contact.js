// Contact Form JavaScript for Mai Daraja Global Website

document.addEventListener("DOMContentLoaded", () => {
  initializeContactForm()
  initializeQuoteForm()
  initializeFileUpload()
  initializeFormValidation()
})

// Contact Form Functionality
function initializeContactForm() {
  const contactForm = document.getElementById("contact-form")

  if (!contactForm) return

  contactForm.addEventListener("submit", function (e) {
    e.preventDefault()

    if (validateForm(this)) {
      submitContactForm(this)
    }
  })
}

// Quote Form Functionality
function initializeQuoteForm() {
  const quoteForm = document.getElementById("quote-form")

  if (!quoteForm) return

  quoteForm.addEventListener("submit", function (e) {
    e.preventDefault()

    if (validateForm(this)) {
      submitQuoteForm(this)
    }
  })
}

// File Upload Functionality
function initializeFileUpload() {
  const fileInputs = document.querySelectorAll('input[type="file"]')

  fileInputs.forEach((input) => {
    input.addEventListener("change", function () {
      const files = Array.from(this.files)
      const maxSize = 10 * 1024 * 1024 // 10MB
      const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/gif",
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ]

      const validFiles = []
      const errors = []

      files.forEach((file) => {
        if (file.size > maxSize) {
          errors.push(`${file.name} is too large. Maximum size is 10MB.`)
        } else if (!allowedTypes.includes(file.type)) {
          errors.push(`${file.name} is not a supported file type.`)
        } else {
          validFiles.push(file)
        }
      })

      if (errors.length > 0) {
        showNotification(errors.join("\n"), "error")
        this.value = ""
      } else {
        updateFileDisplay(this, validFiles)
      }
    })
  })
}

// Update File Display
function updateFileDisplay(input, files) {
  const displayArea = input.parentElement.querySelector(".file-display")

  if (!displayArea) return

  displayArea.innerHTML = ""

  files.forEach((file) => {
    const fileItem = document.createElement("div")
    fileItem.className = "file-item"
    fileItem.innerHTML = `
            <i class="ri-file-line"></i>
            <span class="file-name">${file.name}</span>
            <span class="file-size">(${formatFileSize(file.size)})</span>
            <button type="button" class="remove-file" data-file="${file.name}">
                <i class="ri-close-line"></i>
            </button>
        `

    displayArea.appendChild(fileItem)
  })

  // Add remove file functionality
  displayArea.querySelectorAll(".remove-file").forEach((btn) => {
    btn.addEventListener("click", function () {
      this.parentElement.remove()
      // Reset file input if no files remain
      if (displayArea.children.length === 0) {
        input.value = ""
      }
    })
  })
}

// Format File Size
function formatFileSize(bytes) {
  if (bytes === 0) return "0 Bytes"

  const k = 1024
  const sizes = ["Bytes", "KB", "MB", "GB"]
  const i = Math.floor(Math.log(bytes) / Math.log(k))

  return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
}

// Form Validation
function initializeFormValidation() {
  const forms = document.querySelectorAll("form")

  forms.forEach((form) => {
    const inputs = form.querySelectorAll("input, textarea, select")

    inputs.forEach((input) => {
      input.addEventListener("blur", function () {
        validateField(this)
      })

      input.addEventListener("input", function () {
        clearFieldError(this)
      })
    })
  })
}

// Validate Individual Field
function validateField(field) {
  const value = field.value.trim()
  const type = field.type
  const required = field.hasAttribute("required")

  clearFieldError(field)

  if (required && !value) {
    showFieldError(field, "This field is required")
    return false
  }

  if (value) {
    switch (type) {
      case "email":
        if (!isValidEmail(value)) {
          showFieldError(field, "Please enter a valid email address")
          return false
        }
        break
      case "tel":
        if (!isValidPhone(value)) {
          showFieldError(field, "Please enter a valid phone number")
          return false
        }
        break
      case "url":
        if (!isValidUrl(value)) {
          showFieldError(field, "Please enter a valid URL")
          return false
        }
        break
    }
  }

  return true
}

// Validate Entire Form
function validateForm(form) {
  const fields = form.querySelectorAll("input, textarea, select")
  let isValid = true

  fields.forEach((field) => {
    if (!validateField(field)) {
      isValid = false
    }
  })

  return isValid
}

// Show Field Error
function showFieldError(field, message) {
  field.classList.add("error")

  let errorElement = field.parentElement.querySelector(".field-error")
  if (!errorElement) {
    errorElement = document.createElement("div")
    errorElement.className = "field-error"
    field.parentElement.appendChild(errorElement)
  }

  errorElement.textContent = message
}

// Clear Field Error
function clearFieldError(field) {
  field.classList.remove("error")

  const errorElement = field.parentElement.querySelector(".field-error")
  if (errorElement) {
    errorElement.remove()
  }
}

// Validation Helpers
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

function isValidPhone(phone) {
  const phoneRegex = /^[+]?[1-9][\d]{0,15}$/
  return phoneRegex.test(phone.replace(/[\s\-$$$$]/g, ""))
}

function isValidUrl(url) {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

// Submit Contact Form
function submitContactForm(form) {
  const submitBtn = form.querySelector('button[type="submit"]')
  const originalText = submitBtn.textContent

  // Show loading state
  submitBtn.disabled = true
  submitBtn.innerHTML = '<i class="ri-loader-4-line animate-spin mr-2"></i>Sending...'

  // Simulate form submission (replace with actual API call)
  setTimeout(() => {
    // Reset form
    form.reset()

    // Reset button
    submitBtn.disabled = false
    submitBtn.textContent = originalText

    // Show success message
    showNotification("Thank you for your message! We'll get back to you soon.", "success")
  }, 2000)
}

// Submit Quote Form
function submitQuoteForm(form) {
  const submitBtn = form.querySelector('button[type="submit"]')
  const originalText = submitBtn.textContent

  // Show loading state
  submitBtn.disabled = true
  submitBtn.innerHTML = '<i class="ri-loader-4-line animate-spin mr-2"></i>Submitting...'

  // Simulate form submission (replace with actual API call)
  setTimeout(() => {
    // Reset form
    form.reset()

    // Reset button
    submitBtn.disabled = false
    submitBtn.textContent = originalText

    // Show success message
    showNotification("Quote request submitted successfully! We'll contact you within 24 hours.", "success")
  }, 2000)
}

// Show Notification
function showNotification(message, type = "info") {
  const notification = document.createElement("div")
  notification.className = `notification notification-${type}`
  notification.innerHTML = `
        <div class="notification-content">
            <i class="ri-${type === "success" ? "check" : type === "error" ? "error-warning" : "information"}-line"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">
            <i class="ri-close-line"></i>
        </button>
    `

  document.body.appendChild(notification)

  // Auto remove after 5 seconds
  setTimeout(() => {
    notification.remove()
  }, 5000)

  // Manual close
  notification.querySelector(".notification-close").addEventListener("click", () => {
    notification.remove()
  })
}

// Export functions
window.MaiDarajaContact = {
  initializeContactForm,
  initializeQuoteForm,
  initializeFileUpload,
  initializeFormValidation,
  validateForm,
  showNotification,
}
