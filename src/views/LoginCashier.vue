<template>
  <div class="login-wrapper d-flex align-items-center justify-content-center">
    <div class="row w-100 align-items-center">
      
      <!-- Bagian Kiri -->
      <div class="col-md-6 text-section text-center text-md-start mb-4 mb-md-0">
        <h1 class="fw-bold text-white">Login Cashier</h1>
        <p class="text-light mt-3">
          Kelola bisnis lebih mudah, cepat, dan efisien hanya dengan satu aplikasi.
        </p>

        <!-- Tombol Aksi -->
        <div class="d-flex gap-3 justify-content-center justify-content-md-start mt-4">
          <button class="btn btn-light px-4 rounded-3 fw-bold" @click="goToDemo">
            Jadwalkan Demo
          </button>

          <button
            class="btn btn-outline-light px-4 rounded-3 fw-bold d-flex align-items-center gap-2"
            @click="openWhatsApp"
          >
            <i class="fab fa-whatsapp fs-5"></i> WhatsApp Kami
          </button>

          <link
            rel="stylesheet"
            href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
          />
        </div>
      </div>

      <!-- Form Login -->
      <div class="col-md-6 d-flex justify-content-center">
        <div class="card login-card shadow-lg p-4 rounded-4">
          <h3 class="text-primary fw-bold text-center mb-3">🔐 Login</h3>

          <form @submit.prevent="login">
            <div class="mb-3 text-start">
              <label class="form-label">Email</label>
              <input
                type="email"
                v-model="email"
                class="form-control rounded-3"
                placeholder="Masukkan email"
                required
              />
            </div>

            <div class="mb-3 text-start">
              <label class="form-label">Password</label>
              <input
                type="password"
                v-model="password"
                class="form-control rounded-3"
                placeholder="Masukkan password"
                required
              />
            </div>

            <button
              type="submit"
              class="btn btn-gradient w-100 rounded-3 py-2 fw-bold"
              :disabled="loading"
            >
              Login
            </button>
          </form>

          <p class="mt-3 text-center">
            Belum punya akun?
            <router-link to="/signup" class="fw-bold text-primary text-decoration-none">
              Daftar di sini
            </router-link>
          </p>
        </div>
      </div>
    </div>

    <!-- Overlay Loading -->
    <div v-if="loading" class="overlay">
      <div class="spinner-border text-light" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "LoginView",
  data() {
    return {
      email: "",
      password: "",
      loading: false,
      backendUrl: "https://backend-kulineran-complited.vercel.app",
    };
  },
  methods: {
    async login() {
      this.loading = true;
      try {
        const res = await fetch(`${this.backendUrl}/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: this.email,
            password: this.password,
          }),
        });

        const text = await res.text();
        let data;

        try {
          data = JSON.parse(text);
        } catch {
          throw new Error("Backend tidak mengirim JSON valid: " + text);
        }

        if (!res.ok) throw new Error(data.message || "Login gagal");

        localStorage.setItem("auth_cashier", data.access_token);
        localStorage.setItem("auth_cashier_info", JSON.stringify(data.user));

        this.$router.replace({ name: "CashierDashboard" });
      } catch (err) {
        alert(err.message);
      } finally {
        this.loading = false;
      }
    },

    openWhatsApp() {
      const phone = "6281234567890";
      const message = encodeURIComponent("Halo! Saya tertarik untuk menjadwalkan demo aplikasi POS Anda.");
      window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
    },

    goToDemo() {
      this.$router.push("/demo");
    },
  },
};
</script>

<style scoped>
.login-wrapper {
  min-height: 100vh;
  background: linear-gradient(135deg, #d1d409, #60efff);
  padding: 40px 20px;
}

/* CARD LOGIN */
.login-card {
  width: 100%;
  max-width: 430px;
  background: #ffffffee;
  backdrop-filter: blur(8px);
  border: none;
  animation: fadeIn 0.8s ease;
}

/* BUTTON GRADIENT */
.btn-gradient {
  background: linear-gradient(90deg, #0061ff, #60efff);
  color: white;
  border: none;
  transition: 0.3s;
}
.btn-gradient:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(96, 104, 117, 0.4);
}

/* LOADING OVERLAY */
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.55);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

/* ANIMATION */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* RESPONSIVE */
@media (max-width: 768px) {
  .login-wrapper {
    padding-top: 30px;
    padding-bottom: 30px;
  }
  .text-section h1 {
    font-size: 28px;
  }
}
</style>
