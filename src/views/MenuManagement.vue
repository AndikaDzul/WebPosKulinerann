<template>
  <div class="container mt-4">

    <!-- TITLE -->
    <h2 class="mb-4 text-center fw-bold">🍽 Manajemen Menu Restoran</h2>

    <!-- FORM TAMBAH / EDIT -->
    <div class="card p-4 mb-4">
      <h4 class="mb-3">
        {{ form._id ? "✏ Edit Menu" : "➕ Tambah Menu" }}
      </h4>

      <form @submit.prevent="saveMenu">

        <!-- Nama -->
        <div class="mb-3">
          <label class="form-label">Nama Menu</label>
          <input v-model="form.nama" class="form-control" required />
        </div>

        <!-- Harga -->
        <div class="mb-3">
          <label class="form-label">Harga Menu</label>
          <input type="number" v-model.number="form.harga" class="form-control" required />
        </div>

        <!-- Tipe -->
        <div class="mb-3">
          <label class="form-label">Tipe Menu</label>
          <select v-model="form.type" class="form-control">
            <option value="makanan">Makanan</option>
            <option value="minuman">Minuman</option>
          </select>
        </div>

        <!-- Gambar -->
        <div class="mb-3">
          <label class="form-label">Gambar Menu</label>
          <input type="file" @change="uploadImage" class="form-control" accept="image/*" />
        </div>

        <!-- Preview Gambar -->
        <div v-if="form.gambar" class="text-center mb-3">
          <img :src="form.gambar" class="img-preview" />
        </div>

        <!-- TOMBOL SIMPAN -->
        <button class="btn btn-success w-100 py-2">
          {{ form._id ? "💾 Simpan Perubahan" : "📥 Tambah Menu" }}
        </button>
      </form>
    </div>

    <!-- LIST MENU -->
    <div class="card p-3">
      <h4 class="mb-3">📋 Daftar Menu</h4>

      <div v-if="menus.length === 0" class="text-center text-muted">
        Belum ada menu...
      </div>

      <div class="row">
        <div class="col-md-4 mb-4" v-for="menu in menus" :key="menu._id">
          <div class="card h-100 shadow-sm menu-card">
            <img :src="menu.gambar" class="card-img-top menu-img" />
            <div class="card-body">
              <h5 class="card-title">{{ menu.nama }}</h5>
              <p class="card-text text-success fw-bold">Rp {{ menu.harga }}</p>
            </div>
            <div class="card-footer d-flex justify-content-between">
              <button class="btn btn-warning btn-sm" @click="editMenu(menu)">✏ Edit</button>
              <button class="btn btn-danger btn-sm" @click="deleteMenu(menu._id)">🗑 Hapus</button>
            </div>
          </div>
        </div>
      </div>

    </div>

  </div>
</template>

<script>
export default {
  data() {
    return {
      menus: [],
      form: {
        _id: null,
        nama: "",
        harga: 0,
        type: "makanan",
        gambar: null,
      },
    };
  },
  
  mounted() {
    this.loadMenus();
  },
  methods: {
    uploadImage(e) {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = () => {
        this.form.gambar = reader.result; // base64
      };
      reader.readAsDataURL(file);
    },

    saveMenu() {
      if (!this.form.nama || !this.form.harga) {
        alert("Nama dan harga wajib diisi.");
        return;
      }

      let menus = JSON.parse(localStorage.getItem("menus")) || [];

      if (this.form._id) {
        // UPDATE
        const index = menus.findIndex(m => m._id === this.form._id);
        if (index !== -1) menus[index] = { ...this.form };
      } else {
        // TAMBAH
        menus.push({ ...this.form, _id: Date.now() });
      }

      localStorage.setItem("menus", JSON.stringify(menus));
      this.menus = menus;
      this.resetForm();
    },

    editMenu(menu) {
      this.form = { ...menu };
    },

    deleteMenu(id) {
      if (!confirm("Yakin ingin menghapus menu ini?")) return;

      let menus = JSON.parse(localStorage.getItem("menus")) || [];
      menus = menus.filter(m => m._id !== id);
      localStorage.setItem("menus", JSON.stringify(menus));
      this.menus = menus;
    },

    loadMenus() {
      this.menus = JSON.parse(localStorage.getItem("menus")) || [];
    },

    resetForm() {
      this.form = {
        _id: null,
        nama: "",
        harga: 0,
        type: "makanan",
        gambar: null,
      };
    },
  },
};
</script>

<style scoped>
.menu-img {
  height: 150px;
  object-fit: cover;
  border-bottom: 1px solid #ddd;
}
.menu-card {
  border-radius: 10px;
  overflow: hidden;
}
.img-preview {
  height: 150px;
  border-radius: 10px;
  object-fit: cover;
}
</style>
