// Theme Toggle
const themeToggle = document.getElementById("theme-toggle")
const html = document.documentElement

// Verificar tema salvo
const savedTheme = localStorage.getItem("theme") || "light"
html.setAttribute("data-theme", savedTheme)

themeToggle.addEventListener("click", () => {
  const currentTheme = html.getAttribute("data-theme")
  const newTheme = currentTheme === "light" ? "dark" : "light"

  html.setAttribute("data-theme", newTheme)
  localStorage.setItem("theme", newTheme)
})

// Lightbox Gallery
const images = [
  "/src/img/Fabiany Menezes (1).jpg", "/src/img/Fabiany Menezes (2).jpg", "/src/img/Fabiany Menezes (3).jpg",
  "/src/img/Fabiany Menezes (4).jpg", "/src/img/Fabiany Menezes (5).jpg", "/src/img/Fabiany Menezes (6).jpg",
  "/src/img/Fabiany Menezes (7).jpg", "/src/img/Fabiany Menezes.jpg"
];


let currentImageIndex = 0

function openLightbox(index) {
  currentImageIndex = index
  const lightbox = document.getElementById("lightbox")
  const lightboxImg = document.getElementById("lightbox-img")

  lightboxImg.src = images[currentImageIndex]
  lightbox.classList.add("active")

  // Prevenir scroll do body
  document.body.style.overflow = "hidden"
}

function closeLightbox() {
  const lightbox = document.getElementById("lightbox")
  lightbox.classList.remove("active")

  // Restaurar scroll do body
  document.body.style.overflow = "auto"
}

function changeImage(direction) {
  currentImageIndex += direction

  // Loop nas imagens
  if (currentImageIndex < 0) {
    currentImageIndex = images.length - 1
  } else if (currentImageIndex >= images.length) {
    currentImageIndex = 0
  }

  const lightboxImg = document.getElementById("lightbox-img")
  lightboxImg.src = images[currentImageIndex]
}

// Fechar lightbox com tecla ESC
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeLightbox()
  } else if (e.key === "ArrowLeft") {
    changeImage(-1)
  } else if (e.key === "ArrowRight") {
    changeImage(1)
  }
})

// Fechar lightbox clicando fora da imagem
document.getElementById("lightbox").addEventListener("click", (e) => {
  if (e.target.id === "lightbox") {
    closeLightbox()
  }
})
