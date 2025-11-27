<template>
  <div class="home-luxury">
    <AppNavbar />

    <!-- HERO SECTION -->
    <section class="hero-section">
      <div class="hero-overlay"></div>
      <div class="hero-content text-center animate-fade-up">
        <h1 class="display-3 fw-bold mb-3 hero-title">Culinary</h1>
        <p class="lead mb-4 hero-subtitle text-white">Experience culinary excellence in every bite.</p>
        <router-link to="/foods" class="btn-luxury">
          Explore Menu
        </router-link>
      </div>
    </section>

    <div class="container my-5">
      
      <!-- CHEF'S SIGNATURE -->
      <div class="section-header text-center mb-5 animate-on-scroll">
        <h5 class="text-uppercase letter-spacing-2 text-white">Our Masterpieces</h5>
        <h2 class="display-5 text-white">Kart's Foods</h2>
        <div class="divider-gold mx-auto"></div>
      </div>

      <div class="row g-4">
        <div class="col-md-4 animate-on-scroll" v-for="(item, index) in featuredProducts" :key="item.id || index">
          <div class="luxury-card h-100">
            <div class="card-img-wrapper">
              <img :src="resolveImage(item.gambar)" class="card-img-top" alt="Menu Item" @error="handleImgError">
            </div>
            <div class="card-body text-center p-4">
              <h5 class="card-title text-white">{{ item.nama }}</h5>
              <p class="card-text text-white small">{{ item.keterangan || 'Delicate and flavorful.' }}</p>
              <div class="price-tag my-3 text-gold">{{ formatRupiah(item.harga) }}</div>
              <router-link :to="'/foods/' + item.id" class="btn btn-outline-gold btn-sm">Order Now</router-link>
            </div>
          </div>
        </div>
      </div>

      <!-- OUR STORY / VIDEO -->
      <div class="row align-items-center my-5 py-5 animate-on-scroll">
        <div class="col-lg-6 mb-4 mb-lg-0">
          <div class="video-wrapper shadow-gold">
            <video class="w-100 rounded" autoplay muted loop playsinline>
              <source src="@/assets/images/best-foods.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
        <div class="col-lg-6 ps-lg-5">
          <h2 class="mb-4 text-white">A Culinary Journey</h2>
          <p class="text-white mb-4">
            Founded with a passion for perfection, we bring you the finest ingredients sourced from around the globe. 
            Our chefs craft each dish with precision and artistry, ensuring an unforgettable dining experience.
          </p>
          <div class="d-flex gap-4 info-icons">
            <div class="text-center">
              <i class="fas fa-award fa-2x text-gold mb-2"></i>
              <p class="small text-uppercase">Award Winning</p>
            </div>
            <div class="text-center">
              <i class="fas fa-leaf fa-2x text-gold mb-2"></i>
              <p class="small text-uppercase">Fresh Ingredients</p>
            </div>
            <div class="text-center">
              <i class="fas fa-wine-glass-alt fa-2x text-gold mb-2"></i>
              <p class="small text-uppercase">Premium Bar</p>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- FOOTER -->
    <footer class="luxury-footer py-5 mt-5">
      <div class="container">
        <div class="row g-4">
          <div class="col-md-4 text-center text-md-start">
            <h3 class="mb-3">Karts Foods</h3>
            <p class="text-muted small">
              Elevating gastronomy to an art form. <br>
              Jl. Prof Moch Yamien Gg. Sentosa
            </p>
          </div>
          <div class="col-md-4 text-center">
            <h5 class="mb-3 text-gold">Opening Hours</h5>
            <p class="text-muted small m-0">Mon - Fri: 09:00 - 22:00</p>
            <p class="text-muted small m-0">Sat - Sun: 10:00 - 23:00</p>
          </div>
          <div class="col-md-4 text-center text-md-end">
            <h5 class="mb-3 text-gold">Connect</h5>
            <div class="social-links">
              <a href="#" class="text-muted me-3"><i class="fab fa-instagram"></i></a>
              <a href="#" class="text-muted me-3"><i class="fab fa-facebook"></i></a>
              <a href="#" class="text-muted"><i class="fab fa-whatsapp"></i></a>
            </div>
          </div>
        </div>
        <div class="text-center mt-5 pt-4 border-top border-secondary">
          <small class="text-muted">&copy; 2025 Karts Foods. All Rights Reserved.</small>
        </div>
      </div>
    </footer>

  </div>
</template>

<script>
import AppNavbar from "@/components/AppNavbar.vue";
import axios from "axios";

export default {
  name: "HomeView",
  components: { AppNavbar },
  data() {
    return {
      products: [],
    };
  },
  computed: {
    featuredProducts() {
      return this.products.slice(0, 3);
    }
  },
  mounted() {
    this.fetchProducts();
    this.observeScroll();
  },
  methods: {
    async fetchProducts() {
      try {
        const res = await axios.get("http://localhost:3000/best-products");
        this.products = res.data;
      } catch (err) {
        console.error("Failed to fetch products", err);
      }
    },
    formatRupiah(x) {
      return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
      }).format(x);
    },
    resolveImage(img) {
      if (!img) return "https://via.placeholder.com/300?text=No+Image";
      if (img.startsWith("http") || img.startsWith("data:")) return img;
      try {
        return require(`@/assets/images/${img}`);
      } catch (e) {
        return "https://via.placeholder.com/300?text=Image+Not+Found";
      }
    },
    handleImgError(e) {
      e.target.src = "https://via.placeholder.com/300x200?text=Karts+Foods";
    },
    observeScroll() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      }, { threshold: 0.1 });

      document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
    }
  },
};
</script>

<style scoped>
.home-luxury {
  background-color: var(--bg-dark);
  color: var(--text-light);
  overflow-x: hidden;
}

/* HERO */
.hero-section {
  position: relative;
  height: 80vh;
  background: url('@/assets/images/hero.png') center/cover no-repeat; /* Ensure you have a hero-bg.jpg or fallback */
  background-color: #111; /* Fallback */
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-overlay {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0, 0, 0, 0.6);
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 800px;
  padding: 20px;
}

.hero-title {
  color: #ffffff;
  text-shadow: 0 2px 10px rgba(0,0,0,0.5);
}

/* CARDS */
.luxury-card {
  background: var(--bg-surface);
  border: 1px solid rgba(32, 134, 218, 0.1);
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.luxury-card:hover {
  transform: translateY(-10px);
  box-shadow: var(--shadow-gold);
  border-color: var(--primary-gold);
}

.card-img-wrapper {
  height: 200px;
  overflow: hidden;
}

.card-img-top {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.luxury-card:hover .card-img-top {
  transform: scale(1.1);
}

.btn-outline-gold {
  color: var(--primary-gold);
  border: 1px solid var(--primary-gold);
  border-radius: 0;
  transition: all 0.3s;
}

.btn-outline-gold:hover {
  background: var(--primary-gold);
  color: #000;
}

/* DIVIDER */
.divider-gold {
  width: 60px;
  height: 3px;
  background: var(--primary-gold);
  margin-top: 15px;
}

/* ANIMATIONS */
.animate-fade-up {
  animation: fadeUp 1s ease-out;
}

.animate-on-scroll {
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.8s ease-out;
}

.animate-on-scroll.visible {
  opacity: 1;
  transform: translateY(0);
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

/* FOOTER */
.luxury-footer {
  background: #0f0f0f;
  border-top: 1px solid rgb(8, 6, 172)df;
}

.social-links a {
  font-size: 1.2rem;
  transition: color 0.3s;
}

.social-links a:hover {
  color: var(--primary-gold) !important;
}
</style>
