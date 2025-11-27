<template>
  <div class="settings-page-luxury">
    <div class="container py-5">
      
      <div class="settings-card mx-auto animate-fade-up">
        <!-- Header -->
        <div class="d-flex align-items-center mb-4 border-bottom border-secondary pb-3">
          <button class="btn btn-outline-gold me-3" @click="goBack">
            <i class="fas fa-arrow-left me-2"></i> {{ texts.back }}
          </button>
          <h2 class="m-0 text-gold">{{ texts.title }}</h2>
        </div>

        <!-- Intro -->
        <div class="mb-4">
          <h5 class="text-white">{{ texts.introTitle }}</h5>
          <p class="text-white small opacity-75">
            {{ texts.introDesc }}
          </p>
        </div>

        <!-- Background Settings -->
        <div class="setting-item mb-4">
          <h6 class="text-uppercase letter-spacing-1 mb-3 text-gold">{{ texts.bgColor }}</h6>
          <div class="d-flex gap-3">
            <button
              class="btn btn-outline-gold flex-grow-1"
              :class="{ active: bgColor === 'luxury' }"
              @click="setBackground('luxury')"
            >
              Luxury Dark
            </button>
            <button
              class="btn btn-outline-light flex-grow-1"
              :class="{ active: bgColor === 'light' }"
              @click="setBackground('light')"
            >
              Classic Light
            </button>
          </div>
        </div>

        <!-- Language Settings -->
        <div class="setting-item mb-4">
          <h6 class="text-uppercase letter-spacing-1 mb-3 text-gold">{{ texts.language }}</h6>
          <div class="d-flex gap-3">
            <button
              class="btn btn-outline-gold flex-grow-1"
              :class="{ active: language === 'id' }"
              @click="setLanguage('id')"
            >
              🇮🇩 Indonesia
            </button>
            <button
              class="btn btn-outline-gold flex-grow-1"
              :class="{ active: language === 'en' }"
              @click="setLanguage('en')"
            >
              🇬🇧 English
            </button>
          </div>
        </div>

        <hr class="border-secondary my-4">

        <!-- Privacy & Complaint -->
        <div class="d-grid gap-3">
          <button class="btn btn-luxury-dark text-start d-flex justify-content-between align-items-center" @click="showPrivacy = true">
            <span><i class="fas fa-shield-alt me-2 text-gold"></i> {{ texts.privacyTitle }}</span>
            <i class="fas fa-chevron-right text-muted"></i>
          </button>
          
          <button class="btn btn-luxury-dark text-start d-flex justify-content-between align-items-center" @click="showComplaint = true">
            <span><i class="fas fa-headset me-2 text-gold"></i> {{ texts.complainTitle }}</span>
            <i class="fas fa-chevron-right text-muted"></i>
          </button>
        </div>

      </div>

    </div>

    <!-- Modals -->
    <div v-if="showPrivacy" class="modal-backdrop-luxury">
      <div class="modal-content-luxury animate-up">
        <div class="d-flex justify-content-between align-items-center mb-3 border-bottom border-secondary pb-2">
          <h4 class="text-gold m-0">{{ texts.privacyTitle }}</h4>
          <button class="btn-close-custom" @click="showPrivacy = false">&times;</button>
        </div>
        <div class="modal-body-scroll">
          <p class="text-white mb-3">{{ texts.privacyIntro }}</p>
          <p class="text-white opacity-75">{{ texts.privacyMain }}</p>
          <p class="text-white opacity-75 mt-3">{{ texts.privacyFooter }}</p>
        </div>
        <div class="mt-4 text-end">
          <button class="btn btn-outline-gold btn-sm" @click="showPrivacy = false">{{ texts.close }}</button>
        </div>
      </div>
    </div>

    <div v-if="showComplaint" class="modal-backdrop-luxury">
      <div class="modal-content-luxury animate-up text-center position-relative p-4">
        
        <!-- Cool Back Button (Top Left) -->
        <button class="btn-back-floating" @click="showComplaint = false">
          <i class="fas fa-arrow-left"></i>
        </button>

        <div class="mt-3">
          <i class="fas fa-headset fa-3x text-gold mb-3 animate-pulse"></i>
          <h4 class="text-gold mb-2">{{ texts.complainTitle }}</h4>
          <p class="text-white opacity-75 mb-4 small">
            We are here to assist you. Select a channel below.
          </p>
        </div>
        
        <div class="d-grid gap-3">
          <a :href="whatsappLink" target="_blank" class="btn btn-luxury-gradient shadow-gold">
            <i class="fab fa-whatsapp me-2"></i> WhatsApp Support
          </a>
          <a :href="emailLink" class="btn btn-outline-gold-glow">
            <i class="fas fa-envelope me-2"></i> Email Support
          </a>
        </div>
      </div>
    </div>

  </div>
</template>

<script>
export default {
  name: "SettingsPage",
  data() {
    return {
      language: "id",
      bgColor: "luxury",
      showPrivacy: false,
      showComplaint: false,
      texts: {},
      translations: {
        id: {
          back: "Kembali",
          title: "Pengaturan",
          introTitle: "Preferensi",
          introDesc: "Sesuaikan pengalaman aplikasi Anda dengan gaya Anda.",
          bgColor: "Tema Tampilan",
          language: "Bahasa",
          privacyTitle: "Kebijakan Privasi",
          privacyIntro: "Di Kart's Foods, privasi Anda adalah prioritas utama kami. Kami berkomitmen untuk melindungi informasi pribadi Anda dan memastikan keamanan data Anda setiap saat.",
          privacyMain: "Kami mengumpulkan informasi terbatas hanya untuk tujuan meningkatkan pengalaman bersantap Anda. Data seperti riwayat pesanan dan preferensi kuliner digunakan untuk memberikan rekomendasi yang dipersonalisasi. Kami menjamin bahwa data Anda tidak akan pernah dijual, disewakan, atau dibagikan kepada pihak ketiga tanpa persetujuan eksplisit dari Anda. Semua transaksi diproses melalui gerbang pembayaran yang aman dan terenkripsi.",
          privacyFooter: "Dengan menggunakan aplikasi ini, Anda menyetujui pengumpulan dan penggunaan informasi sesuai dengan kebijakan ini. Kami dapat memperbarui kebijakan ini dari waktu ke waktu untuk mencerminkan perubahan dalam praktik kami atau hukum yang berlaku.",
          complainTitle: "Pusat Bantuan",
          close: "Tutup"
        },
        en: {
          back: "Back",
          title: "Settings",
          introTitle: "Preferences",
          introDesc: "Customize your app experience to match your style.",
          bgColor: "Appearance",
          language: "Language",
          privacyTitle: "Privacy Policy",
          privacyIntro: "At Kart's Foods, your privacy is our top priority. We are committed to protecting your personal information and ensuring your data security at all times.",
          privacyMain: "We collect limited information solely for the purpose of enhancing your dining experience. Data such as order history and culinary preferences are used to provide personalized recommendations. We guarantee that your data will never be sold, rented, or shared with third parties without your explicit consent. All transactions are processed through secure and encrypted payment gateways.",
          privacyFooter: "By using this application, you agree to the collection and use of information in accordance with this policy. We may update this policy from time to time to reflect changes in our practices or applicable laws.",
          complainTitle: "Help Center",
          close: "Close"
        }
      }
    };
  },
  computed: {
    whatsappLink() {
      return "https://wa.me/6281322233928?text=Halo,%20saya%20butuh%20bantuan.";
    },
    emailLink() {
      return "mailto:dika70287@gmail.com?subject=Bantuan%20Aplikasi";
    }
  },
  mounted() {
    const savedLang = localStorage.getItem("language");
    if (savedLang) this.language = savedLang;
    
    const savedBg = localStorage.getItem("bgColor");
    if (savedBg) this.bgColor = savedBg;
    
    this.updateTexts();
    this.applyBackground();
  },
  methods: {
    goBack() {
      this.$router.back();
    },
    setBackground(theme) {
      this.bgColor = theme;
      localStorage.setItem("bgColor", theme);
      this.applyBackground();
    },
    applyBackground() {
      if (this.bgColor === 'light') {
        document.body.style.backgroundColor = '#f8f9fa';
        document.body.style.color = '#212529';
      } else {
        document.body.style.backgroundColor = '#1a1a1a';
        document.body.style.color = '#f5f5f5';
      }
    },
    setLanguage(lang) {
      this.language = lang;
      localStorage.setItem("language", lang);
      this.updateTexts();
    },
    updateTexts() {
      this.texts = this.translations[this.language];
    }
  }
};
</script>

<style scoped>
.settings-page-luxury {
  min-height: 100vh;
  padding-top: 20px;
}

.settings-card {
  max-width: 600px;
  background: rgba(45, 45, 45, 0.95);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(212, 175, 55, 0.2);
  border-radius: 16px;
  padding: 40px;
  box-shadow: 0 15px 40px rgba(0,0,0,0.4);
}

.text-gold {
  color: var(--primary-gold) !important;
}

.text-white {
  color: #ffffff !important;
}

.opacity-75 {
  opacity: 0.75;
}

.btn-outline-gold {
  color: var(--primary-gold);
  border: 1px solid var(--primary-gold);
  background: transparent;
  transition: all 0.3s;
}

.btn-outline-gold:hover, .btn-outline-gold.active {
  background: var(--primary-gold);
  color: #000;
  box-shadow: 0 0 15px rgba(212, 175, 55, 0.3);
}

.btn-luxury-dark {
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.1);
  color: var(--text-light);
  padding: 18px;
  border-radius: 10px;
  transition: all 0.3s;
}

.btn-luxury-dark:hover {
  background: rgba(255,255,255,0.1);
  border-color: var(--primary-gold);
  transform: translateX(5px);
}

/* Modal */
.modal-backdrop-luxury {
  position: fixed;
  top: 0; left: 0; width: 100%; height: 100%;
  background: rgba(0,0,0,0.85);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content-luxury {
  background: #222;
  border: 1px solid var(--primary-gold);
  padding: 30px;
  border-radius: 16px;
  width: 90%;
  max-width: 500px;
  box-shadow: 0 0 50px rgba(212, 175, 55, 0.15);
}

.modal-body-scroll {
  max-height: 60vh;
  overflow-y: auto;
  padding-right: 10px;
}

/* Custom Scrollbar for Modal */
.modal-body-scroll::-webkit-scrollbar {
  width: 6px;
}
.modal-body-scroll::-webkit-scrollbar-track {
  background: #333;
}
.modal-body-scroll::-webkit-scrollbar-thumb {
  background: var(--primary-gold);
  border-radius: 3px;
}

.btn-close-custom {
  background: none;
  border: none;
  color: var(--text-muted);
  font-size: 1.5rem;
  cursor: pointer;
  transition: color 0.3s;
}

.btn-close-custom:hover {
  color: var(--primary-gold);
}

.animate-fade-up {
  animation: fadeUp 0.5s ease-out;
}

.animate-up {
  animation: slideUp 0.3s ease-out;
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes slideUp {
  from { transform: translateY(30px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

/* Cool Back Button */
.btn-back-floating {
  position: absolute;
  top: 20px;
  left: 20px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid rgba(212, 175, 55, 0.3);
  background: rgba(0,0,0,0.3);
  color: var(--primary-gold);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  cursor: pointer;
}

.btn-back-floating:hover {
  background: var(--primary-gold);
  color: #000;
  transform: scale(1.1) rotate(-10deg);
  box-shadow: 0 0 15px rgba(212, 175, 55, 0.5);
}

/* Pulse Animation for Icon */
.animate-pulse {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.1); opacity: 0.8; }
  100% { transform: scale(1); opacity: 1; }
}

/* Gradient Button */
.btn-luxury-gradient {
  background: linear-gradient(135deg, #D4AF37, #F2D06B);
  border: none;
  color: #000;
  font-weight: bold;
  padding: 12px;
  border-radius: 8px;
  transition: transform 0.2s;
}
.btn-luxury-gradient:hover {
  transform: translateY(-3px);
  box-shadow: 0 5px 20px rgba(212, 175, 55, 0.4);
}

/* Glow Outline Button */
.btn-outline-gold-glow {
  background: transparent;
  border: 1px solid var(--primary-gold);
  color: var(--primary-gold);
  padding: 12px;
  border-radius: 8px;
  transition: all 0.3s;
}
.btn-outline-gold-glow:hover {
  background: rgba(212, 175, 55, 0.1);
  box-shadow: 0 0 15px rgba(212, 175, 55, 0.3);
  color: #fff;
}
</style>
