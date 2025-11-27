<template>
  <div class="home-view">
    <AppNavbar />

    <div class="container py-4">

      <!-- Header -->
      <div class="row align-items-center mb-3">
        <div class="col-md-8">
          <h2 class="page-title">{{ texts.header }}</h2>
          <p class="text-muted current-date">{{ currentDate }}</p>
        </div>
      </div>

      <!-- CATEGORY BUTTONS -->
      <div class="row mb-3">
        <div class="col text-center">
          <button
            class="btn category-btn"
            :class="{ active: category === 'makanan' }"
            @click="setCategory('makanan')"
          >
            Makanan
          </button>

          <button
            class="btn category-btn"
            :class="{ active: category === 'minuman' }"
            @click="setCategory('minuman')"
          >
            Minuman
          </button>
        </div>
      </div>

      <!-- Search -->
      <div class="row mb-3">
        <div class="col">
          <div class="input-group mb-3 search-bar shadow-sm">
            <input
              v-model="search"
              type="text"
              class="form-control search-input"
              :placeholder="texts.searchPlaceholder"
              @input="filterItems"
            />
            <div class="input-group-append">
              <span class="input-group-text search-icon">
                <i class="fas fa-search"></i>
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- List Produk -->
      <div class="row mb-5">
        <div class="col-md-4 mt-4" v-for="item in products" :key="item.id">
          <CardProduct
            :product="item"
            :mejaList="mejaList"
            @orderPlaced="handleOrder"
          >
            <template #actions>
              <button class="btn btn-sm btn-warning mt-2 w-100" @click="openEditModal(item)">
                {{ texts.editMenu }}
              </button>

              <!-- Tombol Hapus -->
              <button class="btn btn-sm btn-danger mt-2 w-100" @click="deleteMenu(item.id)">
                Hapus Menu
              </button>
            </template>
          </CardProduct>
        </div>
      </div>
    </div>

    <!-- Modal -->
    <div v-if="showModal" class="modal-backdrop">
      <div class="modal-content">
        <h5>{{ editMode ? texts.editMenu : texts.addMenu }}</h5>

        <div class="form-group mt-2">
          <label>{{ texts.name }} (ID)</label>
          <input v-model="form.nama" type="text" class="form-control" />
        </div>

        <div class="form-group mt-2">
          <label>{{ texts.name }} (EN)</label>
          <input v-model="form.nama_en" type="text" class="form-control" />
        </div>

        <div class="form-group mt-2">
          <label>{{ texts.price }}</label>
          <input v-model.number="form.harga" type="number" class="form-control" />
        </div>

        <div class="form-group mt-2">
          <label>{{ texts.type }}</label>
          <select v-model="form.type" class="form-control">
            <option value="makanan">Makanan</option>
            <option value="minuman">Minuman</option>
          </select>
        </div>

        <div class="form-group mt-2">
          <label>{{ texts.imageUrl }}</label>
          <input v-model="form.gambar" type="text" class="form-control" />
        </div>

        <div class="mt-3 text-end">

          <button class="btn btn-secondary me-2" @click="closeModal">
            {{ texts.cancel }}
          </button>

          <button class="btn btn-success" @click="saveMenu">
            {{ texts.save }}
          </button>

          <!-- Tombol Delete di Dalam Modal -->
          <button
            v-if="editMode"
            class="btn btn-danger ms-2"
            @click="deleteMenu(form.id)"
          >
            Hapus
          </button>

        </div>
      </div>
    </div>

  </div>
</template>

<script>
import AppNavbar from "@/components/AppNavbar.vue";
import CardProduct from "@/components/CardProduct.vue";

export default {
  name: "HomeView",
  components: { AppNavbar, CardProduct },

  data() {
    return {
      products: [],
      search: "",
      category: "makanan",
      currentDate: "",
      totalMeja: 20,
      mejaList: [],
      language: "id",
      texts: {},

      translations: {
        id: {
          header: "Daftar Makanan & Minuman 🍽️",
          searchPlaceholder: "Cari makanan atau minuman...",
          editMenu: "Edit Menu",
          addMenu: "Tambah Menu",
          save: "Simpan",
          cancel: "Batal",
          name: "Nama Menu",
          price: "Harga",
          type: "Tipe",
          imageUrl: "URL Gambar",
          orderAlert: "Pesanan",
          qty: "Jumlah",
          tableNo: "No Meja",
          note: "Keterangan"
        }
      },

      allItems: [
        { id: 1, kode: "K-01", nama: "Sate Ayam", nama_en: "Chicken Satay", harga: 16000, is_ready: true, gambar: "sate-ayam.jpg", type: "makanan" },
        { id: 1, kode: "K-01", nama: "Bakmie Mewah", nama_en: "Chicken Satay", harga: 17000, is_ready: true, gambar: "bakmie.jpg", type: "makanan" },
        { id: 1, kode: "K-01", nama: "Lontong Ayam", nama_en: "Chicken Satay", harga: 10000, is_ready: true, gambar: "lontong-opor-ayam.jpg", type: "makanan" },
        { id: 2, kode: "K-01", nama: "Kentang Goreng", nama_en: "Chicken Satay", harga: 20000, is_ready: true, gambar: "kentang-goreng.jpg", type: "makanan" },
        { id: 3, kode: "K-06", nama: "Pangsit Ayam", nama_en: "Meatballs", harga: 16000, is_ready: true, gambar: "pangsit.jpg", type: "makanan" },
        { id: 4, kode: "K-06", nama: "Nasi Ayam Geprek", nama_en: "Meatballs", harga: 15000, is_ready: true, gambar: "nasi-ayam-geprek.jpg", type: "makanan" },
        { id: 5, kode: "K-02", nama: "Nasi Goreng Telur", nama_en: "Fried Rice with Egg", harga: 14000, is_ready: true, gambar: "nasi-goreng-telor.jpg", type: "makanan" },
        { id: 6, kode: "K-03", nama: "Nasi Rames", nama_en: "Mixed Rice", harga: 12000, is_ready: true, gambar: "nasi-rames.jpg", type: "makanan" },
        { id: 7, kode: "K-04", nama: "Mie Ayam Bakso", nama_en: "Chicken Noodle with Meatballs", harga: 14000, is_ready: true, gambar: "mie-ayam-bakso.jpg", type: "makanan" },
        { id: 8, kode: "K-05", nama: "Mie Goreng", nama_en: "Fried Noodles", harga: 13000, is_ready: true, gambar: "mie-goreng.jpg", type: "makanan" },
        { id: 9, kode: "K-06", nama: "Bakso", nama_en: "Meatballs", harga: 10000, is_ready: true, gambar: "bakso.jpg", type: "makanan" },
        { id: 101, kode: "M-01", nama: "Es Teh", nama_en: "Iced Tea", harga: 5000, is_ready: true, gambar: "es-teh.jpg", type: "minuman" },
        { id: 102, kode: "M-02", nama: "Es Jeruk", nama_en: "Iced Orange", harga: 7000, is_ready: true, gambar: "es-jeruk.jpg", type: "minuman" },
        { id: 102, kode: "M-02", nama: "Coffe Late", nama_en: "Iced Orange", harga: 15000, is_ready: true, gambar: "cofe-late.jpg", type: "minuman" },
        { id: 103, kode: "M-03", nama: "Jus Alpukat", nama_en: "Avocado Juice", harga: 12000, is_ready: true, gambar: "jus-alpukat.jpg", type: "minuman" },
        { id: 104, kode: "M-04", nama: "Kopi Hitam", nama_en: "Black Coffee", harga: 8000, is_ready: true, gambar: "kopi-hitam.jpg", type: "minuman" }
      ],

      showModal: false,
      editMode: false,
      form: {
        id: null,
        nama: "",
        nama_en: "",
        harga: 0,
        type: "makanan",
        gambar: ""
      }
    };
  },

  methods: {
    filterItems() {
      let filtered = this.allItems.filter(item => item.type === this.category);

      if (this.search.trim() !== "") {
        filtered = filtered.filter(item => {
          const name = this.language === "id" ? item.nama : item.nama_en;
          return name.toLowerCase().includes(this.search.toLowerCase());
        });
      }

      this.setProducts(filtered);
    },

    setCategory(cat) {
      this.category = cat;
      this.filterItems();
    },

    setProducts(data) {
      this.products = data.map(item => ({
        ...item,
        nama: this.language === "id" ? item.nama : item.nama_en
      }));
    },

    setCurrentDate() {
      this.currentDate = new Date().toLocaleDateString("id-ID", {
        weekday: "long", year: "numeric", month: "long", day: "numeric"
      });
    },

    initMejaList() {
      this.mejaList = Array.from({ length: this.totalMeja }, (_, i) => i + 1);
    },

    handleOrder(orderDetail) {
      alert(
        `${this.texts.orderAlert}: ${orderDetail.product.nama}\n` +
        `${this.texts.qty}: ${orderDetail.jumlah}\n` +
        `${this.texts.tableNo}: ${orderDetail.noMeja}\n` +
        `${this.texts.note}: ${orderDetail.keterangan}`
      );
    },

    openEditModal(item) {
      this.editMode = true;
      this.form = { ...item };
      this.showModal = true;
    },

    closeModal() {
      this.showModal = false;
    },

    saveMenu() {
      if (!this.form.nama || !this.form.harga) {
        alert("Nama dan harga wajib diisi!");
        return;
      }

      if (this.editMode) {
        const index = this.allItems.findIndex(i => i.id === this.form.id);
        if (index !== -1) this.allItems[index] = { ...this.form };
      } else {
        const newId = Math.max(...this.allItems.map(i => i.id)) + 1;
        this.allItems.push({ ...this.form, id: newId });
      }

      this.filterItems();
      this.showModal = false;
    },

    deleteMenu(id) {
      if (!confirm("Yakin ingin menghapus menu ini?")) return;

      this.allItems = this.allItems.filter(item => item.id !== id);
      this.filterItems();
      this.showModal = false;
    },

    loadLanguage() {
      this.texts = this.translations["id"];
      this.setProducts(this.allItems.filter(i => i.type === this.category));
      this.setCurrentDate();
    }
  },

  mounted() {
    this.loadLanguage();
    this.initMejaList();
  }
};
</script>

<style scoped>
.category-btn {
  background: #fff;
  border: 2px solid #ff5b84;
  color: #ff5b84;
  margin: 5px;
  padding: 8px 25px;
  border-radius: 30px;
  font-weight: 600;
  transition: 0.3s;
}

.category-btn.active,
.category-btn:hover {
  background: #ff5b84;
  color: white;
  box-shadow: 0 6px 15px rgba(255, 91, 132, 0.3);
}

.home-view {
  min-height: 100vh;
  background: linear-gradient(160deg, #ffedf0 0%, #f0f8ff 100%);
  font-family: "Poppins", sans-serif;
}

.search-bar {
  border-radius: 50px;
  background-color: #fff;
}

.search-input {
  border: none;
}

.search-icon {
  background: #ff5b84;
  color: white;
}
</style>