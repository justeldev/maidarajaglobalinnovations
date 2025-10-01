// Projects JavaScript for Mai Daraja Global Website

document.addEventListener("DOMContentLoaded", () => {
  initializeProjectFilters()
  initializeProjectGallery()
  initializeProjectModals()
})

function initializeProjectFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn")
  const projectCards = document.querySelectorAll(".project-card")

  if (filterButtons.length === 0 || projectCards.length === 0) return

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const filter = this.getAttribute("data-filter")

      // Update active button
      filterButtons.forEach((btn) => {
        btn.classList.remove("active")
        btn.classList.remove("bg-primary-blue", "text-white")
        btn.classList.add("bg-white", "text-primary-blue")
      })

      this.classList.add("active")
      this.classList.remove("bg-white", "text-primary-blue")
      this.classList.add("bg-primary-blue", "text-white")

      // Filter projects with animation
      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category")
        const year = card.getAttribute("data-year")

        let shouldShow = false

        if (filter === "all") {
          shouldShow = true
        } else if (filter === "2024" || filter === "2023") {
          shouldShow = year === filter
        } else {
          shouldShow = category === filter
        }

        if (shouldShow) {
          card.style.display = "block"
          card.style.opacity = "0"
          card.style.transform = "translateY(20px)"

          setTimeout(() => {
            card.style.opacity = "1"
            card.style.transform = "translateY(0)"
            card.style.transition = "all 0.3s ease"
          }, 100)
        } else {
          card.style.opacity = "0"
          card.style.transform = "translateY(-20px)"

          setTimeout(() => {
            card.style.display = "none"
          }, 300)
        }
      })
    })
  })
}

// Project Gallery with Lightbox
function initializeProjectGallery() {
  const galleryItems = document.querySelectorAll(".gallery-item")

  galleryItems.forEach((item) => {
    item.addEventListener("click", function (e) {
      e.preventDefault()

      const imageUrl = this.getAttribute("href")
      const title = this.getAttribute("data-title") || ""
      const description = this.getAttribute("data-description") || ""

      openLightbox(imageUrl, title, description)
    })
  })
}

// Lightbox Functionality
function openLightbox(imageUrl, title, description) {
  const lightbox = document.createElement("div")
  lightbox.className = "lightbox-overlay"
  lightbox.innerHTML = `
        <div class="lightbox-container">
            <button class="lightbox-close" aria-label="Close lightbox">
                <i class="ri-close-line"></i>
            </button>
            <img src="${imageUrl}" alt="${title}" class="lightbox-image">
            <div class="lightbox-content">
                <h3 class="lightbox-title">${title}</h3>
                <p class="lightbox-description">${description}</p>
            </div>
        </div>
    `

  document.body.appendChild(lightbox)
  document.body.style.overflow = "hidden"

  // Close lightbox functionality
  const closeBtn = lightbox.querySelector(".lightbox-close")
  closeBtn.addEventListener("click", closeLightbox)

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      closeLightbox()
    }
  })

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox()
    }
  })

  function closeLightbox() {
    lightbox.remove()
    document.body.style.overflow = ""
  }
}

function initializeProjectModals() {
  // Handle modal opening via onclick attributes in HTML
  window.openProjectModal = (projectId) => {
    const projectData = getProjectData(projectId)
    if (projectData) {
      showProjectModal(projectData)
    }
  }

  window.closeProjectModal = () => {
    const modal = document.getElementById("projectModal")
    if (modal) {
      modal.style.display = "none"
      document.body.style.overflow = ""
    }
  }
}

function getProjectData(projectId) {
  const projectsData = {
    project1: {
      title: "Commercial Complex Lagos",
      location: "Victoria Island, Lagos, Nigeria",
      category: "General Contract",
      value: "₦2.5B",
      duration: "18 months",
      area: "25,000 sq ft",
      completion: "March 2024",
      description:
        "Modern 5-story commercial complex featuring retail spaces, office suites, and underground parking. LEED certified with sustainable design elements.",
      features: ["LEED Certified", "Underground Parking", "Modern Architecture", "Sustainable Design"],
      client: "Lagos Commercial Properties Ltd.",
      images: ["https://res.cloudinary.com/dr83qj6bf/image/upload/v1759205959/hillcrest1_ntz5rb.jpg"],
    },
    project2: {
      title: "Luxury Residential Estate",
      location: "Maitama District, Abuja, Nigeria",
      category: "Real Estate",
      value: "₦8.2B",
      duration: "24 months",
      area: "50 units, 3,500-5,000 sq ft each",
      completion: "In Progress - 75% Complete",
      description:
        "Premium gated community with 50 luxury units, clubhouse, swimming pool, and 24/7 security. Modern amenities with traditional Nigerian architectural elements.",
      features: ["Gated Community", "Clubhouse", "Swimming Pool", "24/7 Security"],
      client: "Abuja Premium Developments",
      images: ["https://res.cloudinary.com/dr83qj6bf/image/upload/v1759205959/rome1_ipnjgy.jpg"],
    },
    project3: {
      title: "Boutique Hotel Interior",
      location: "Garki District, Abuja, Nigeria",
      category: "Interior Design",
      value: "₦1.8B",
      duration: "12 months",
      area: "80 rooms + common areas",
      completion: "February 2024",
      description:
        "Contemporary African-inspired interior design for 80-room luxury hotel. Features local artworks, custom furniture, and sustainable materials.",
      features: ["Contemporary African Design", "Local Artworks", "Custom Furniture", "Sustainable Materials"],
      client: "Royal Suites Hotel Group",
      images: ["https://res.cloudinary.com/dr83qj6bf/image/upload/v1759205969/elmvilla1_h4v0wy.jpg"],
    },
    project4: {
      title: "Hasiyah Mall",
      location: "Kano, Nigeria",
      category: "General Contract",
      value: "₦3.6B",
      duration: "20 months",
      area: "40,000 sq ft",
      completion: "October 2023",
      description:
        "Large-scale shopping mall with international retail outlets, food court, and cinema complex. Designed for urban retail lifestyle.",
      features: ["Retail Outlets", "Food Court", "Cinema Complex", "Parking"],
      client: "Hasiyah Properties Ltd.",
      images: ["https://res.cloudinary.com/dr83qj6bf/image/upload/v1759205969/hasiya1_kuhwtl.jpg"],
    },
    project5: {
      title: "Zamzam Estate",
      location: "Kaduna, Nigeria",
      category: "Real Estate",
      value: "₦6.5B",
      duration: "30 months",
      area: "120 housing units",
      completion: "December 2023",
      description:
        "Mid-size residential estate featuring 120 units with modern designs, playgrounds, and community hall.",
      features: ["Playgrounds", "Community Hall", "Modern Housing Units", "Green Spaces"],
      client: "Kaduna Estate Developers",
      images: ["https://res.cloudinary.com/dr83qj6bf/image/upload/v1759205969/zamzam1_gx5otq.jpg"],
    },
    project6: {
      title: "Corporate Office Interiors",
      location: "Lagos, Nigeria",
      category: "Interior Design",
      value: "₦900M",
      duration: "10 months",
      area: "15,000 sq ft",
      completion: "June 2022",
      description:
        "Sleek and functional office spaces designed for productivity and aesthetics with custom furniture and energy-efficient lighting.",
      features: ["Custom Furniture", "Energy-efficient Lighting", "Ergonomic Design", "Modern Aesthetics"],
      client: "Global Corporate Services",
      images: ["https://res.cloudinary.com/dr83qj6bf/image/upload/v1759205959/services-2_op1chk.jpg"],
    },
  };

  return projectsData[projectId] || null;
}

function showProjectModal(projectData) {
  const modal = document.getElementById("projectModal")
  const modalContent = document.getElementById("modalContent")

  if (!modal || !modalContent) return

  modalContent.innerHTML = `
    <div class="bg-white rounded-2xl max-w-4xl mx-auto max-h-[90vh] overflow-y-auto">
      <div class="relative">
        <img src="${projectData.images[0]}" alt="${projectData.title}" class="w-full h-64 md:h-80 object-cover rounded-t-2xl">
        <div class="absolute top-4 right-4">
          <span class="bg-primary-blue text-white px-3 py-1 rounded-full text-sm font-semibold">${projectData.category}</span>
        </div>
      </div>
      
      <div class="p-6 md:p-8">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-3xl font-heading font-bold text-primary-blue">${projectData.title}</h2>
          <span class="text-2xl font-bold text-success-green">${projectData.value}</span>
        </div>
        
        <p class="text-accent-orange font-semibold mb-6 flex items-center gap-2">
          <i class="ri-map-pin-line"></i>
          ${projectData.location}
        </p>
        
        <div class="grid md:grid-cols-2 gap-6 mb-6">
          <div class="space-y-3">
            <div class="flex justify-between">
              <span class="text-text-secondary">Client:</span>
              <span class="font-semibold">${projectData.client}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-text-secondary">Duration:</span>
              <span class="font-semibold">${projectData.duration}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-text-secondary">Area:</span>
              <span class="font-semibold">${projectData.area}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-text-secondary">Status:</span>
              <span class="font-semibold text-success-green">${projectData.completion}</span>
            </div>
          </div>
          
          <div>
            <h4 class="font-heading font-bold text-primary-blue mb-3">Key Features</h4>
            <ul class="space-y-2">
              ${projectData.features
                .map(
                  (feature) => `
                <li class="flex items-center gap-2">
                  <i class="ri-check-line text-success-green"></i>
                  <span class="text-text-secondary">${feature}</span>
                </li>
              `,
                )
                .join("")}
            </ul>
          </div>
        </div>
        
        <div class="mb-6">
          <h4 class="font-heading font-bold text-primary-blue mb-3">Project Description</h4>
          <p class="text-text-secondary leading-relaxed">${projectData.description}</p>
        </div>
        
        <div class="flex gap-4">
          <a href="https://wa.me/2348077379147?text=Hello! I'm interested in a similar project like ${projectData.title}." 
             class="bg-accent-orange text-white px-6 py-3 rounded-lg font-medium hover:bg-orange-600 transition-colors inline-flex items-center gap-2">
            <i class="ri-whatsapp-line"></i>
            Get Similar Quote
          </a>
          <a href="contact.html" 
             class="bg-primary-blue text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-800 transition-colors inline-flex items-center gap-2">
            <i class="ri-phone-line"></i>
            Contact Us
          </a>
        </div>
      </div>
    </div>
  `

  modal.style.display = "flex"
  modal.style.alignItems = "center"
  modal.style.justifyContent = "center"
  modal.style.position = "fixed"
  modal.style.top = "0"
  modal.style.left = "0"
  modal.style.width = "100%"
  modal.style.height = "100%"
  modal.style.backgroundColor = "rgba(0, 0, 0, 0.8)"
  modal.style.zIndex = "9999"
  modal.style.padding = "1rem"

  document.body.style.overflow = "hidden"
}

// Project Search Functionality
function initializeProjectSearch() {
  const searchInput = document.getElementById("project-search")
  const projectItems = document.querySelectorAll(".project-item")

  if (!searchInput || projectItems.length === 0) return

  searchInput.addEventListener("input", function () {
    const searchTerm = this.value.toLowerCase()

    projectItems.forEach((item) => {
      const title = item.querySelector(".project-title")?.textContent.toLowerCase() || ""
      const description = item.querySelector(".project-description")?.textContent.toLowerCase() || ""
      const category = item.getAttribute("data-category")?.toLowerCase() || ""

      if (title.includes(searchTerm) || description.includes(searchTerm) || category.includes(searchTerm)) {
        item.style.display = "block"
        item.classList.add("animate-fade-in")
      } else {
        item.style.display = "none"
        item.classList.remove("animate-fade-in")
      }
    })
  })
}

// Initialize project search
document.addEventListener("DOMContentLoaded", initializeProjectSearch)

// Export functions
window.MaiDarajaProjects = {
  initializeProjectFilters,
  initializeProjectGallery,
  initializeProjectModals,
  initializeProjectSearch,
  openLightbox,
  openProjectModal: window.openProjectModal,
  closeProjectModal: window.closeProjectModal,
}
