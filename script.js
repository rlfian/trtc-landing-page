// ===========================
// CUSTOM CURSOR
// ===========================
const cursor = document.querySelector(".cursor")
const cursorFollower = document.querySelector(".cursor-follower")

let mouseX = 0
let mouseY = 0
let cursorX = 0
let cursorY = 0
let followerX = 0
let followerY = 0

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX
  mouseY = e.clientY
})

function animateCursor() {
  // Smooth cursor movement
  const speed = 0.2
  const followerSpeed = 0.1

  cursorX += (mouseX - cursorX) * speed
  cursorY += (mouseY - cursorY) * speed

  followerX += (mouseX - followerX) * followerSpeed
  followerY += (mouseY - followerY) * followerSpeed

  cursor.style.left = cursorX + "px"
  cursor.style.top = cursorY + "px"

  cursorFollower.style.left = followerX + "px"
  cursorFollower.style.top = followerY + "px"

  requestAnimationFrame(animateCursor)
}

animateCursor()

// ===========================
// SMOOTH SCROLL
// ===========================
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

// ===========================
// PARALLAX EFFECT
// ===========================
const parallaxElements = document.querySelectorAll("[data-parallax]")

function parallaxScroll() {
  const scrolled = window.pageYOffset

  parallaxElements.forEach((element) => {
    const speed = element.getAttribute("data-parallax")
    const yPos = -(scrolled * speed)
    element.style.transform = `translateY(${yPos}px)`
  })
}

window.addEventListener("scroll", () => {
  requestAnimationFrame(parallaxScroll)
})

// ===========================
// INTERSECTION OBSERVER
// ===========================
const observerOptions = {
  threshold: 0.15,
  rootMargin: "0px 0px -100px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible")
    }
  })
}, observerOptions)

// Observe all elements with animate-in class
const animatedElements = document.querySelectorAll(".animate-in")
animatedElements.forEach((element) => {
  observer.observe(element)
})

// ===========================
// HEADER BACKGROUND ON SCROLL
// ===========================
const header = document.querySelector(".header")
let lastScroll = 0

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset

  if (currentScroll > 100) {
    header.style.background = "rgba(255, 255, 255, 0.95)"
  } else {
    header.style.background = "rgba(255, 255, 255, 0.8)"
  }

  lastScroll = currentScroll
})

// ===========================
// MARQUEE DUPLICATION
// ===========================
const marqueeContent = document.querySelector(".marquee-content")
if (marqueeContent) {
  const clone = marqueeContent.cloneNode(true)
  marqueeContent.parentElement.appendChild(clone)
}

// ===========================
// SERVICE CARDS INTERACTION
// ===========================
const serviceCards = document.querySelectorAll(".service-card")

serviceCards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "scale(1.02)"
  })

  card.addEventListener("mouseleave", () => {
    card.style.transform = "scale(1)"
  })
})

// ===========================
// CONSOLE MESSAGE
// ===========================
console.log("%c TRTC ", "background: #111; color: #fff; font-size: 20px; padding: 10px;")
console.log("%c Crafting Digital Legacies ", "font-size: 12px; color: #111;")
