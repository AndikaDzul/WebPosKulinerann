<template>
  <div class="card mb-5">
    <img
      :src="imageSrc"
      class="card-img-top"
      :alt="product.nama"
      style="height: 200px; object-fit: cover;"
    />
    <div class="card-body">
      <h5 class="card-title">{{ product.nama }}</h5>
      <p class="card-text">
        <strong>Harga :</strong> <span class="text-success">Rp {{ product.harga }}</span>
      </p>

      <!-- Jumlah Pesanan -->
      <div class="mb-2">
        <label for="jumlah">Jumlah Pesan</label>
        <select v-model="jumlah" class="form-control" id="jumlah">
          <option v-for="n in 10" :key="n" :value="n">{{ n }}</option>
        </select>
      </div>

      <!-- Keterangan -->
      <div class="mb-2">
        <label for="ket">Masukkan Keterangan</label>
        <textarea
          v-model="keterangan"
          class="form-control"
          id="ket"
          placeholder="Keterangan spt : Pedas, Nasi Setengah .."
        ></textarea>
      </div>

      <!-- Denah Meja -->
      <div class="mb-3">
        <label>Pilih Nomor Meja</label>
        <div class="denah-meja mt-2">
          <div
            v-for="meja in totalMeja"
            :key="meja.id"
            class="meja"
            :class="{
              'selected': noMeja === meja.id,
              'occupied': meja.terisi
            }"
            @click="pilihMeja(meja)"
          >
            {{ meja.id }}
          </div>
        </div>
      </div>

      <!-- Tombol Pesan -->
      <button 
        class="btn btn-success w-100"
        @click="tambahKeKeranjang"
        :disabled="!noMeja"
      >
        🛒 Pesan
      </button>
    </div>

    <!-- Isi Keranjang -->
    <div v-if="cart.length" class="p-3 border-top mt-3">
      <h5>🛍 Isi Keranjang</h5>
      <table class="table table-sm">
        <thead>
          <tr>
            <th>Produk</th>
            <th>Jumlah</th>
            <th>Keterangan</th>
            <th>No Meja</th>
            <th>Total</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, index) in cart" :key="index">
            <td>{{ item.nama }}</td>
            <td>
              <input
                type="number"
                v-model.number="item.jumlah"
                class="form-control form-control-sm"
                min="1"
                @change="simpanCart"
              />
            </td>
            <td>
              <input
                type="text"
                v-model="item.keterangan"
                class="form-control form-control-sm"
                @change="simpanCart"
              />
            </td>
            <td>
              <input
                type="number"
                v-model.number="item.noMeja"
                class="form-control form-control-sm"
                min="1"
                @change="simpanCart"
              />
            </td>
            <td>Rp {{ item.harga * item.jumlah }}</td>
            <td>
              <button class="btn btn-danger btn-sm" @click="hapusItem(index)">🗑</button>
            </td>
          </tr>
        </tbody>
      </table>
      <div class="text-end mt-2">
        <strong>Total: Rp {{ totalHarga }}</strong>
      </div>
    </div>

    <!-- Toast Notifikasi -->
    <div v-if="showToast" class="toast-notif show">
      ⚠️ Pilih nomor meja terlebih dahulu!
    </div>
  </div>
</template>

<script>
export default {
  props: ["product"],
  data() {
    return {
      jumlah: 1,
      keterangan: "",
      noMeja: null,
      totalMeja: [],
      cart: [],
      showToast: false,
    };
  },
  computed: {
    totalHarga() {
      return this.cart.reduce((t, i) => t + i.harga * i.jumlah, 0);
    },
    imageSrc() {
      const img = this.product.gambar || this.product.image;
      if (!img) return "https://via.placeholder.com/300?text=No+Image";
      if (img.startsWith("http") || img.startsWith("data:")) {
        return img;
      }
      try {
        return require(`@/assets/images/${img}`);
      } catch (e) {
        return "https://via.placeholder.com/300?text=Image+Not+Found";
      }
    }
  },
  mounted() {
    this.loadCart();
    this.generateMeja();
  },
  methods: {
    generateMeja() {
      // total 20 meja, 20% terisi
      this.totalMeja = Array.from({ length: 20 }, (_, i) => ({
        id: i + 1,
        terisi: Math.random() < 0.2,
      }));
    },
    pilihMeja(meja) {
      if (meja.terisi) return;
      this.noMeja = meja.id;
    },
    tambahKeKeranjang() {
      if (!this.noMeja) {
        this.showToastMessage();
        return;
      }

      const index = this.cart.findIndex(
        (item) =>
          item.id === this.product.id &&
          item.keterangan === this.keterangan &&
          item.noMeja === this.noMeja
      );

      if (index !== -1) {
        this.cart[index].jumlah += this.jumlah;
      } else {
        this.cart.push({
          id: this.product.id,
          nama: this.product.nama,
          harga: this.product.harga,
          gambar: this.product.gambar || this.product.image,
          jumlah: this.jumlah,
          keterangan: this.keterangan,
          noMeja: this.noMeja,
        });
      }

      this.simpanCart();

      // Reset input
      this.jumlah = 1;
      this.keterangan = "";
      this.noMeja = null;
    },
    hapusItem(index) {
      if (confirm("Yakin ingin menghapus item ini?")) {
        this.cart.splice(index, 1);
        this.simpanCart();
      }
    },
    simpanCart() {
      localStorage.setItem("cart", JSON.stringify(this.cart));
    },
    loadCart() {
      this.cart = JSON.parse(localStorage.getItem("cart")) || [];
    },
    showToastMessage() {
      this.showToast = true;
      setTimeout(() => {
        this.showToast = false;
      }, 3000);
    },
  },
};
</script>

<style scoped>
.card {
  max-width: 650px;
  margin: auto;
}

/* Denah Meja Responsive */
.denah-meja {
  display: grid;
  gap: 12px;
  grid-template-columns: repeat(auto-fill, minmax(50px, 1fr));
  justify-items: center;
}
.meja {
  width: 50px;
  height: 50px;
  background: #f0f0f0;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}
.meja:hover {
  transform: scale(1.1);
}
.meja.selected {
  background-color: #28a745;
  color: #fff;
  box-shadow: 0 0 10px #28a745;
}
.meja.occupied {
  background-color: #dc3545;
  color: #fff;
  cursor: not-allowed;
  opacity: 0.7;
}

/* Toast Notifikasi */
.toast-notif {
  position: fixed;
  top: 20px;
  right: 20px;
  background-color: #ffc107;
  color: #212529;
  padding: 15px 20px;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.3);
  font-weight: bold;
  opacity: 0;
  transform: translateY(-20px);
  transition: all 0.3s ease;
  z-index: 9999;
}
.toast-notif.show {
  opacity: 1;
  transform: translateY(0);
}

/* Responsive untuk HP */
@media (max-width: 576px) {
  .denah-meja {
    grid-template-columns: repeat(auto-fill, minmax(40px, 1fr));
    gap: 8px;
  }
  .meja {
    width: 40px;
    height: 40px;
    font-size: 0.9rem;
  }
}
</style>