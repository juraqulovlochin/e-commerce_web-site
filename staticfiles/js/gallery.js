function toggleVideo() {
  const video = document.getElementById("heroVideo")
  const btn = document.getElementById("playPauseBtn")

  if (video.paused) {
    video.play()
    btn.innerHTML = '<i class="fas fa-pause text-white text-lg"></i>'
  } else {
    video.pause()
    btn.innerHTML = '<i class="fas fa-play text-white text-lg"></i>'
  }
}
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const submitBtn = form.querySelector("button[type=submit]");
  const submitText = document.getElementById("submitText");
  const submitLoading = document.getElementById("submitLoading");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // 🔄 Loading tugmasini yoqish
    submitText.classList.add("hidden");
    submitLoading.classList.remove("hidden");
    submitBtn.disabled = true;

    try {
      const formData = new FormData(form);
      const response = await fetch(form.action, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Server xatosi");
      }

      const data = await response.json();

      // ✅ Muvaffaqiyatli yuborildi
      alert(data.message || "Xabar muvaffaqiyatli yuborildi!");
      form.reset();
    } catch (error) {
      console.error("Xatolik:", error);
      alert("Xabar yuborishda muammo yuz berdi, qayta urinib ko‘ring!");
    } finally {
      // 🔄 Tugmani qayta tiklash
      submitText.classList.remove("hidden");
      submitLoading.classList.add("hidden");
      submitBtn.disabled = false;
    }
  });
});

const carImage = document.getElementById('carImage');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const thumbnails = document.querySelectorAll('.thumbnail');
document.addEventListener("DOMContentLoaded", () => {
  initializeScrollEffects()
})
initializeScrollEffects()

// Rasmlar ro'yxatini yaratish
const images = Array.from(thumbnails).map(thumb => thumb.src);
let currentIndex = 0;
let autoSlideInterval;

// Rasmni o'zgartirish funksiyasi
function changeImage(index) {
    currentIndex = (index + images.length) % images.length; // Tsiklni ta'minlash
    carImage.src = images[currentIndex];

    // Aktiv thumbnailni belgilash
    thumbnails.forEach((thumb, i) => {
        thumb.classList.toggle('border-blue-500', i === currentIndex);
        thumb.classList.toggle('border-transparent', i !== currentIndex);
    });
}

// Oldinga o'tish
function nextImage() {
    changeImage(currentIndex + 1);
}

// Orqaga o'tish
function prevImage() {
    changeImage(currentIndex - 1);
}

// Avtomatik aylanish funksiyasi
function startAutoSlide() {
    autoSlideInterval = setInterval(nextImage, 5000); // Har 5 sekundda o'zgaradi
}

// Avtomatik aylanishni to'xtatish
function stopAutoSlide() {
    clearInterval(autoSlideInterval);
}

// Tugmalar uchun hodisalar
prevBtn.addEventListener('click', () => {
    stopAutoSlide();
    prevImage();
    startAutoSlide();
});

nextBtn.addEventListener('click', () => {
    stopAutoSlide();
    nextImage();
    startAutoSlide();
});

// Thumbnail rasmlarga bosish hodisasi
thumbnails.forEach((thumb, index) => {
    thumb.addEventListener('click', () => {
        stopAutoSlide();
        changeImage(index);
        startAutoSlide();
    });
});

// Galereya yuklanganda avtomatik aylanishni boshlash
document.addEventListener('DOMContentLoaded', () => {
    startAutoSlide();

    // Birinchi rasmni faol qilish
    thumbnails[0].classList.add('border-blue-500');
});

// Galereyaga kursor kelganda va chiqqanda avtomatik aylanishni boshqarish
carImage.parentElement.addEventListener('mouseenter', stopAutoSlide);
carImage.parentElement.addEventListener('mouseleave', startAutoSlide);
async function fetchProducts() {
  try {
    // Django API endpointidan ma'lumot olish
    const response = await fetch('/api/products/') // API endpointni o'zingizning URL'ingizga almashtiring
    const data = await response.json()
    products = data.products // Serverdan kelgan mahsulotlar
    renderProducts()
  } catch (error) {
    console.error("{% trans 'Mahsulotlarni yuklashda xatolik:' %}", error)
    showNotification("{% trans 'Mahsulotlarni yuklashda xatolik yuz berdi!' %}", "error")
  }
}

// Mahsulotlarni ko'rsatish

// Global o'zgaruvchi
let currentFilter = "all"

function filterProducts(category) {
  currentFilter = category

  // Update filter buttons
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.remove("active", "bg-red-500", "text-white")
    btn.classList.add("bg-gray-200", "text-gray-700")
  })

  // Find and update the clicked button
  const buttons = document.querySelectorAll(".filter-btn")
  buttons.forEach((btn) => {
    if (
      (category === "all" && btn.textContent.trim() === "{% trans 'Barchasi' %}") ||
      (category === "cnc" && btn.textContent.trim() === "{% trans 'CNC Stanoklar' %}") ||
      (category === "tokarny" && btn.textContent.trim() === "{% trans 'Tokarniy Stanoklar' %}") ||
      (category === "frezerny" && btn.textContent.trim() === "{% trans 'Frezerniy Stanoklar' %}") ||
      (category === "elektr" && btn.textContent.trim() === "{% trans 'Elektr Qismlari' %}")
    ) {
      btn.classList.add("active", "bg-red-500", "text-white")
      btn.classList.remove("bg-gray-200", "text-gray-700")
    }
  })

  // Filter products using data-category
  const productCards = document.querySelectorAll(".product-card")
  productCards.forEach((card) => {
    const cardCategory = card.getAttribute("data-category")
    if (category === "all" || cardCategory === category) {
      card.style.display = "block"
    } else {
      card.style.display = "none"
    }
  })
}

// Global o'zgaruvchilar

const categories = JSON.parse('{{ categories_json|safe }}').map(cat => ({ slug: cat.fields.slug, name: cat.fields.name })); // Backenddan JSON sifatida kelgan categories

function filterProducts(category) {
  currentFilter = category;

  console.log("Filtering with category:", category); // Debug uchun

  // Update filter buttons
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.remove("active", "bg-red-500", "text-white");
    btn.classList.add("bg-gray-200", "text-gray-700");
  });

  // Find and update the clicked button
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    const btnCategory = categories.find(cat => cat.name === btn.textContent.trim());
    if (btnCategory && (category === "all" || btnCategory.slug === category)) {
      btn.classList.add("active", "bg-red-500", "text-white");
      btn.classList.remove("bg-gray-200", "text-gray-700");
    }
  });

  // Filter products using data-category
  const productCards = document.querySelectorAll(".product-card");
  productCards.forEach((card) => {
    const cardCategory = card.getAttribute("data-category");
    console.log("Card category:", cardCategory); // Debug uchun
    if (category === "all" || cardCategory === category) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

function openProductModal(productId) {
  const product = products.find((p) => p.pk === productId);
  if (!product) return;

  document.getElementById("productModalTitle").textContent = product.fields.name;
  document.getElementById("productModalPrice").textContent = `$${product.fields.price}`;
  document.getElementById("productModalDescription").textContent = product.fields.description;

  const modal = document.getElementById("productModal");
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeProductModal() {
  const modal = document.getElementById("productModal");
  modal.classList.add("hidden");
  document.body.style.overflow = "auto";
}

function orderProduct() {
  showNotification("{% trans 'Buyurtma qabul qilindi! Tez orada siz bilan bog'lanamiz.' %}");
  closeProductModal();
}

function addToCart(productName) {
  showNotification(`${productName} {% blocktrans %}savatga qoshildi!{% endtrasnblock`);
}

function showNotification(message, type = "success") {
  const notification = document.getElementById("notification");
  const notificationText = document.getElementById("notificationText");

  notification.className = `notification px-6 py-3 rounded-lg shadow-lg ${type === "error" ? "bg-red-500" : "bg-green-500"} text-white`;

  notificationText.textContent = message;
  notification.classList.add("show");

  setTimeout(() => {
    notification.classList.remove("show");
  }, 4000);
}
document.addEventListener("DOMContentLoaded", () => {
    initializeScrollEffects();
});


// static/js/scrollbar.js

// Progress bar funksiyalari
function initializeScrollEffects() {
    // Progress bar
    const progressBar = document.getElementById('progressBar');

    // Scroll progressi
    window.addEventListener('scroll', () => {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight - windowHeight;
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollPercent = (scrollTop / documentHeight) * 100;

        if (progressBar) {
            progressBar.style.width = scrollPercent + '%';
        }

        // Back to top tugmasi
        const backToTop = document.getElementById('backToTop');
        if (backToTop) {
            if (scrollTop > 300) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        }
    });

    // Back to top funksiyasi
    window.scrollToTop = function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    // Sectionga yumshoq scroll
    window.scrollToSection = function(sectionId) {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    };

    // Parallax effektlari
    window.addEventListener('scroll', () => {
        const parallaxElements = document.querySelectorAll('.parallax-bg');
        parallaxElements.forEach(element => {
            const scrollPosition = window.pageYOffset;
            const elementPosition = element.offsetTop;
            const distance = scrollPosition - elementPosition;

            if (distance > -window.innerHeight && distance < element.offsetHeight) {
                const speed = 0.5;
                element.style.backgroundPositionY = distance * speed + 'px';
            }
        });
    });

    // Scroll animatsiyalari
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);

    // Animatsiya qilinadigan elementlar
    const animatedElements = document.querySelectorAll('.card-hover, .product-card, .news-card');
    animatedElements.forEach(el => {
        observer.observe(el);
    });

    console.log('Scroll effektlari yuklandi');
}

// DOM yuklanganda ishga tushirish
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeScrollEffects);
} else {
    initializeScrollEffects();
}
