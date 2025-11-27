<template>
  <div class="cashier-layout">
    <!-- SIDEBAR -->
    <aside class="sidebar">
      <div class="sidebar-header">
        <h3 class="brand">
          <i class="fas fa-cash-register me-2"></i> KasirApp
        </h3>
      </div>

      <ul class="menu">
        <li @click="goPage('dashboard')" :class="{ active: page === 'dashboard' }">
          <i class="fas fa-home"></i> Dashboard
        </li>
        <li @click="goPage('orders')" :class="{ active: page === 'orders' }">
          <i class="fas fa-receipt"></i> Pesanan
        </li>
        <li @click="goPage('foods')" :class="{ active: page === 'foods' }">
          <i class="fas fa-utensils"></i> Menu Makanan
        </li>
        <li @click="goPage('reports')" :class="{ active: page === 'reports' }">
          <i class="fas fa-chart-line"></i> Laporan
        </li>
        <li @click="logout">
          <i class="fas fa-sign-out-alt"></i> Logout
        </li>
      </ul>
    </aside>

    <!-- MAIN CONTENT -->
    <main class="content">
      <!-- HEADER -->
      <header class="topbar d-flex justify-content-between align-items-center px-4">
        <h2 class="fw-bold">{{ pageTitle }}</h2>
        <div class="user-info d-flex align-items-center">
          <img src="https://i.pravatar.cc/40" class="user-avatar" />
          <div class="ms-2">
            <small class="text-muted">Kasir</small>
            <p class="m-0 fw-bold">{{ cashierName }}</p>
          </div>
        </div>
      </header>

      <!-- LOADING -->
      <div v-if="loading" class="text-center mt-5">
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
      </div>

      <!-- DASHBOARD -->
      <div v-if="page === 'dashboard' && !loading" class="dashboard mt-4">
        <div class="row g-3">
          <div class="col-md-4">
            <div class="card-summary">
              <h6>Penghasilan Hari Ini</h6>
              <h3>{{ formatRupiah(omzet) }}</h3>
              <i class="fas fa-wallet icon text-gold"></i>
            </div>
          </div>
          <div class="col-md-4">
            <div class="card-summary">
              <h6>Total Transaksi</h6>
              <h3>{{ totalTransaksi }}</h3>
              <i class="fas fa-receipt icon text-gold"></i>
            </div>
          </div>
          <div class="col-md-4">
            <div class="card-summary">
              <h6>Pelanggan Hari Ini</h6>
              <h3>{{ pelangganHariIni }}</h3>
              <i class="fas fa-users icon text-gold"></i>
            </div>
          </div>
        </div>

        <div class="card mt-4 p-3 shadow-sm chart-card">
          <h5 class="fw-bold">Grafik Penjualan Mingguan</h5>
          <canvas id="salesChart"></canvas>
        </div>
      </div>

      <!-- PESANAN -->
<div v-if="page === 'orders' && !loading" class="orders-page mt-4">
  <h3 class="mb-3">📦 Pesanan Terbaru</h3>

  <div v-if="latestOrders.length === 0" class="alert alert-warning text-center">
    Belum ada pesanan masuk.
  </div>

  <div v-else class="table-responsive">
    <table class="table table-dark table-hover align-middle text-center shadow-sm">
      <thead class="table-dark">
        <tr>
          <th>#</th>
          <th>Nama Pelanggan</th>
          <th>Email</th>
          <th>No Meja</th>
          <th>Menu</th>
          <th>Total</th>
          <th>Metode</th>
          <th>Status</th>
          <th>Aksi</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(order, index) in latestOrders" :key="order._id || index">
          <td>{{ index + 1 }}</td>
          <td>{{ order.customerName || order.user?.name || 'Tidak Diketahui' }}</td>
          <td>{{ order.customerEmail || order.email || order.user?.email || '-' }}</td>
          <td>
            <span v-if="order.items && order.items.length">
              {{ order.items.map(i => i.noMeja || '-').join(', ') }}
            </span>
            <span v-else>-</span>
          </td>
          <td class="text-start">
            <ul class="list-unstyled m-0 p-0 text-start">
              <li v-for="item in order.items" :key="item.id">
                {{ item.nama }} x{{ item.jumlah }}
                <small class="text-muted" v-if="item.keterangan">({{ item.keterangan }})</small>
              </li>
            </ul>
          </td>
          <td>{{ formatRupiah(order.amount || order.total) }}</td>
          <td>{{ order.metodePembayaran || '-' }}</td>
          <td>
            <span
              class="badge"
              :class="order.status === 'done' ? 'bg-success' : 'bg-warning'"
            >
              {{ order.status === 'done' ? 'Selesai' : 'Menunggu' }}
            </span>
          </td>
          <td>
            <button
              v-if="order.status !== 'done'"
              class="btn btn-sm btn-success"
              @click="setOrderDone(order)"
            >
              ✅ Selesai
            </button>
            <button class="btn btn-sm btn-danger" @click="deleteOrder(order._id)">
              🗑 Hapus
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</div>


      <!-- rest of component (foods, reports) unchanged... -->
      <!-- MENU MAKANAN -->
      <div v-if="page === 'foods' && !loading" class="foods-page mt-4">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <h3 class="fw-bold">🍔 Daftar Menu Makanan</h3>
          <button class="btn btn-primary" @click="openAddModal">➕ Tambah Menu</button>
        </div>

        <!-- Input Search -->
        <div class="mb-3">
          <input
            v-model="searchKeyword"
            @input="searchFoods"
            type="text"
            class="form-control"
            placeholder="Cari menu makanan..."
          />
        </div>

        <div v-if="filteredFoods.length === 0" class="alert alert-warning text-center">
          Belum ada menu makanan.
        </div>

        <div v-else class="row g-3">
          <div v-for="food in filteredFoods" :key="food._id" class="col-md-4">
            <div class="card shadow-sm food-card">
              <img
                :src="food.image || 'https://via.placeholder.com/300?text=No+Image'"
                class="card-img-top food-img"
              />
              <div class="card-body">
                <h5 class="fw-bold">{{ food.nama || 'Menu tanpa nama' }}</h5>
                <p class="text-muted m-0">{{ food.kategori || "Tanpa kategori" }}</p>
                <p class="text-muted small" v-if="food.keterangan">{{ food.keterangan }}</p>
                <h6 class="text-success mt-2">{{ formatRupiah(food.harga || 0) }}</h6>

                <div class="d-flex justify-content-between mt-3">
                  <button class="btn btn-sm btn-warning" @click="openEditModal(food)">
                    ✏ Edit
                  </button>
                  <button class="btn btn-sm btn-danger" @click="deleteFood(food._id)">
                    🗑 Hapus
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- MODAL TAMBAH / EDIT -->
        <div v-if="showModal" class="modal-bg">
          <div class="modal-box shadow">
            <h4 class="fw-bold mb-3">{{ editMode ? 'Edit Menu' : 'Tambah Menu' }}</h4>

            <div class="mb-3">
              <label>Nama Menu</label>
              <input v-model="form.nama" class="form-control" />
            </div>

            <div class="mb-3">
              <label>Harga</label>
              <input v-model="form.harga" type="number" class="form-control" />
            </div>

            <div class="mb-3">
              <label>Kategori</label>
              <input v-model="form.kategori" class="form-control" />
            </div>

            <div class="mb-3">
              <label>Keterangan (opsional)</label>
              <input v-model="form.keterangan" class="form-control" placeholder="Misal: pedas sedikit" />
            </div>

            <div class="mb-3">
              <label>URL Gambar</label>
              <input v-model="form.image" class="form-control" />
            </div>

            <div class="d-flex justify-content-end gap-2 mt-4">
              <button class="btn btn-secondary" @click="closeModal">Batal</button>
              <button class="btn btn-success" @click="saveFood">💾 Simpan</button>
            </div>
          </div>
        </div>
      </div>

      <!-- LAPORAN -->
      <div v-if="page === 'reports' && !loading" class="reports-page mt-4">
        <div class="row mb-4">
          <div class="col-md-4">
            <div class="card-summary green shadow-sm">
              <h6>Total Semua Penjualan</h6>
              <h3>{{ formatRupiah(totalPenjualan) }}</h3>
              <i class="fas fa-money-bill-wave icon"></i>
            </div>
          </div>
        </div>

        <div class="card p-4 shadow-sm mb-4">
          <h5 class="fw-bold mb-3">📊 Grafik Penjualan (Per Hari)</h5>
          <canvas id="salesReportChart"></canvas>
        </div>

        <div class="card p-4 shadow-sm">
          <h5 class="fw-bold mb-3">🧾 Detail Transaksi</h5>

          <div v-if="salesReport.length === 0" class="alert alert-warning">
            Belum ada transaksi.
          </div>

          <div
            v-for="order in salesReport"
            :key="order._id"
            class="card mb-3 border-0 shadow-sm"
          >
            <div class="card-header bg-light d-flex justify-content-between align-items-center">
              <div>
                <strong>{{ order.customerName || order.user?.name || 'Tidak Diketahui' }}</strong> - {{ order.metodePembayaran }}
              </div>

              <div class="d-flex align-items-center gap-2">
                <small class="text-muted">{{ order.tanggal }}</small>
                <button
                  class="btn btn-sm btn-outline-danger"
                  @click="deleteOrder(order._id)"
                >
                  🗑 Hapus
                </button>
              </div>
            </div>

            <div class="card-body p-2">
              <div
                v-for="item in order.items"
                :key="item.id"
                class="d-flex justify-content-between text-muted small"
              >
                <span>{{ item.nama }} x{{ item.jumlah }} <small v-if="item.keterangan">({{ item.keterangan }})</small></span>
                <span>{{ formatRupiah(item.harga * item.jumlah) }}</span>
              </div>

              <hr class="my-2" />

              <div class="d-flex justify-content-between fw-bold">
                <span>Total</span>
                <span>{{ formatRupiah(order.amount) }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

    </main>

    <!-- RECEIPT MODAL (KARTS FOODS STRUK) -->
    <div v-if="showReceipt" class="receipt-modal">
      <div class="receipt-wrapper">
        <div class="receipt-box" id="printArea">
          <!-- Header -->
          <div class="receipt-header text-center">
            <h3 class="mb-0">Karts Foods</h3>
            <p class="small m-0">Komplek Spenda </p>
            <p class="small m-0">Telp: 0813-222-33928</p>
            <p class="small m-0">NPWP: 12.345.678.9-012.345</p>
          </div>

          <hr />

          <!-- Info transaksi -->
          <div class="d-flex justify-content-between small">
            <span>No. Transaksi</span>
            <span>{{ receiptData.txnId }}</span>
          </div>
          <div class="d-flex justify-content-between small">
            <span>Kasir</span>
            <span>{{ cashierName }}</span>
          </div>
          <div class="d-flex justify-content-between small">
            <span>Email Pelanggan</span>
            <span>{{ receiptData.customerEmail || '-' }}</span>
          </div>
          <div class="d-flex justify-content-between small">
            <span>Waktu</span>
            <span>{{ formatDate(receiptData.createdAt) }}</span>
          </div>

          <hr />

          <!-- Items -->
          <div v-for="(item, idx) in receiptData.items" :key="idx" class="receipt-item small">
            <div class="d-flex justify-content-between">
              <div class="item-left">
                <div class="fw-bold">{{ item.nama }}</div>
                <div class="small text-muted" v-if="item.keterangan">{{ item.keterangan }}</div>
              </div>
              <div class="item-right text-end">
                <div>{{ item.jumlah }} x {{ formatRupiah(item.harga) }}</div>
                <div class="fw-bold">{{ formatRupiah((item.harga || 0) * (item.jumlah || 0)) }}</div>
              </div>
            </div>
          </div>

          <hr />

          <!-- Totals -->
          <div class="d-flex justify-content-between small">
            <span>Subtotal</span>
            <span>{{ formatRupiah(receiptData.subtotal || receiptData.amount || 0) }}</span>
          </div>
          <div v-if="receiptData.tax" class="d-flex justify-content-between small">
            <span>Pajak</span>
            <span>{{ formatRupiah(receiptData.tax) }}</span>
          </div>
          <div class="d-flex justify-content-between fw-bold total-row">
            <span>TOTAL</span>
            <span>{{ formatRupiah(receiptData.amount || 0) }}</span>
          </div>

          <div v-if="receiptData.payment" class="d-flex justify-content-between small">
            <span>Bayar</span>
            <span>{{ formatRupiah(receiptData.payment) }}</span>
          </div>
          <div v-if="receiptData.change" class="d-flex justify-content-between small">
            <span>Kembalian</span>
            <span>{{ formatRupiah(receiptData.change) }}</span>
          </div>

          <hr />

          <div class="text-center small">
            <p class="m-0">Terima kasih telah berbelanja di Karts Foods!</p>
            <p class="m-0">Barang yang sudah dibeli tidak dapat dikembalikan.</p>
          </div>
        </div>

        <!-- Buttons -->
        <div class="receipt-actions mt-3 d-flex justify-content-center gap-2">
          <button class="btn btn-primary" @click="printReceipt">🖨 Print</button>
          <button class="btn btn-secondary" @click="closeReceipt">Tutup</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Chart from "chart.js/auto";

export default {
  name: "CashierDashboard",
  data() {
    return {
      page: "dashboard",
      cashierName: "",
      omzet: 0,
      totalTransaksi: 0,
      pelangganHariIni: 0,
      latestOrders: [],
      backendUrl: "https://backend-kulineran-complited.vercel.app",
      salesReport: [],
      foods: [],
      filteredFoods: [],
      searchKeyword: "",
      showModal: false,
      editMode: false,
      form: {
        _id: null,
        nama: "",
        harga: 0,
        kategori: "",
        keterangan: "",
        image: ""
      },
      // chart instances
      dashboardChartInstance: null,
      reportChartInstance: null,

      authToken: localStorage.getItem("auth_cashier") || null,
      userInfo: JSON.parse(localStorage.getItem("auth_cashier_info") || "{}"),
      loading: true,

      // Receipt related
      showReceipt: false,
      receiptData: {
        txnId: "",
        _id: "",
        items: [],
        subtotal: 0,
        tax: 0,
        amount: 0,
        payment: 0,
        change: 0,
        createdAt: new Date().toISOString(),
        customerName: ""
      },
    };
  },

  computed: {
    pageTitle() {
      if (this.page === "dashboard") return "Dashboard Kasir";
      if (this.page === "orders") return "Pesanan Terbaru";
      if (this.page === "foods") return "Menu Makanan";
      if (this.page === "reports") return "Laporan Penjualan";
      return "Halaman Kasir";
    },
    totalPenjualan() {
      return this.salesReport.reduce((t, o) => t + (Number(o.amount) || 0), 0);
    },
  },

  watch: {
    latestOrders: {
      handler() {
        this.refreshDashboardStats();
      },
      deep: true,
      immediate: true
    },
    searchKeyword() {
      this.searchFoods();
    },
    // jika user pindah ke dashboard, render chart (pastikan DOM ready)
    page(newPage) {
      if (newPage === "dashboard") {
        this.$nextTick(() => this.renderDashboardChart());
      } else if (newPage === "reports") {
        this.$nextTick(() => this.renderSalesReportChart());
      }
    },
    // jika data laporan berubah, update chart laporan
    salesReport: {
      handler() {
        if (this.page === "reports") {
          this.$nextTick(() => this.renderSalesReportChart());
        }
      },
      deep: true
    }
  },

  created() {
    this.cashierName = this.userInfo.name || "Kasir Karts Foods";
    this.fetchAllData();
  },

  mounted() {
    // render chart saat mounted (tapi pakai nextTick untuk memastikan canvas ada)
    this.$nextTick(() => {
      if (this.page === "dashboard") this.renderDashboardChart();
    });
  },

  beforeUnmount() {
    // destroy semua chart bila ada
    if (this.dashboardChartInstance && this.dashboardChartInstance.canvas) {
      try { this.dashboardChartInstance.destroy(); } catch (e) { /* noop */ }
      this.dashboardChartInstance = null;
    }
    if (this.reportChartInstance && this.reportChartInstance.canvas) {
      try { this.reportChartInstance.destroy(); } catch (e) { /* noop */ }
      this.reportChartInstance = null;
    }
  },

  methods: {
    async fetchAllData() {
      this.loading = true;
      await Promise.all([this.fetchOrders(), this.fetchSalesReport(), this.fetchFoods()]);
      this.loading = false;
      // render chart jika halaman dashboard masih aktif
      this.$nextTick(() => {
        if (this.page === "dashboard") this.renderDashboardChart();
        if (this.page === "reports") this.renderSalesReportChart();
      });
    },

    goPage(page) {
      this.page = page;
      // rendering handled by watcher 'page'
    },

    logout() {
      localStorage.removeItem("auth_cashier");
      localStorage.removeItem("auth_cashier_info");
      this.$router.replace("/login-cashier");
    },

    async fetchOrders() {
      try {
        const res = await fetch(`${this.backendUrl}/orders`, {
          headers: { Authorization: `Bearer ${this.authToken}` }
        });
        const data = await res.json();
        this.latestOrders = Array.isArray(data) ? data.reverse().map(o => ({
          ...o,
          status: o.status || "pending",
          createdAt: o.createdAt || new Date().toISOString()
        })) : [];
      } catch (err) { console.error(err); this.latestOrders = []; }
      console.log("Fetched orders:", this.latestOrders); // DEBUG: Check if email exists in orders
    },

    async fetchSalesReport() {
      try {
        const res = await fetch(`${this.backendUrl}/orders`, {
          headers: { Authorization: `Bearer ${this.authToken}` }
        });
        const data = await res.json();
        this.salesReport = Array.isArray(data) ? data.reverse().map(o => ({
          ...o,
          amount: Number(o.amount || 0),
          tanggal: new Date(o.createdAt).toLocaleString("id-ID"),
          createdAt: o.createdAt || new Date().toISOString()
        })) : [];
      } catch (err) { console.error(err); this.salesReport = []; }
    },

    async fetchFoods() {
      try {
        const res = await fetch(`${this.backendUrl}/foods`, {
          headers: { Authorization: `Bearer ${this.authToken}` },
        });
        const data = await res.json();
        this.foods = Array.isArray(data) ? data : [];
        this.filteredFoods = this.foods;
      } catch (err) { 
        console.error(err); 
        this.foods = [];
        this.filteredFoods = [];
      }
    },

    searchFoods() {
      const keyword = this.searchKeyword.trim().toLowerCase();
      this.filteredFoods = this.foods.filter(f => (f.nama || "").toLowerCase().includes(keyword));
    },

    refreshDashboardStats() {
      this.totalTransaksi = this.latestOrders.length;
      
      // Get today's date in local time (YYYY-MM-DD)
      const d = new Date();
      const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

      // Filter orders for today
      const todayOrders = this.latestOrders.filter(o => {
        if (!o.createdAt) return false;
        const orderDate = new Date(o.createdAt);
        const dateStr = `${orderDate.getFullYear()}-${String(orderDate.getMonth() + 1).padStart(2, '0')}-${String(orderDate.getDate()).padStart(2, '0')}`;
        return dateStr === today;
      });

      // Sum amount of TODAY'S orders (include pending to show potential income)
      this.omzet = todayOrders.reduce((sum, o) => sum + Number(o.amount || 0), 0);

      // Count customers today
      const customersToday = todayOrders.map(o => o.customerName || o.user?.name || "Tidak Diketahui");
      this.pelangganHariIni = [...new Set(customersToday)].length;
    },

    // ----- SET ORDER DONE + SHOW RECEIPT -----
    async setOrderDone(order) {
      try {
        order.status = "done";
        await fetch(`${this.backendUrl}/orders/${order._id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${this.authToken}`
          },
          body: JSON.stringify({ status: "done" }),
        });

        this.refreshDashboardStats();

        const txnId = this.generateTxnId(order._id);
        const createdAt = order.createdAt || new Date().toISOString();
        const items = Array.isArray(order.items) ? order.items : [];

        const subtotal = items.reduce((s, it) => s + ((Number(it.harga) || 0) * (Number(it.jumlah) || 0)), 0);
        const tax = order.tax ? Number(order.tax) : 0;
        const amount = Number(order.amount || subtotal + tax);
        const payment = order.payment ? Number(order.payment) : amount;
        const change = payment - amount;

        this.receiptData = {
          txnId,
          _id: order._id,
          items,
          subtotal,
          tax,
          amount,
          payment,
          change,
          createdAt,
          customerName: order.customerName || "",
          customerEmail: order.customerEmail || order.email || order.user?.email || ""
        };

        this.showReceipt = true;
      } catch (err) {
        console.error("Gagal set order done:", err);
        alert("Terjadi error saat menandai pesanan selesai.");
      }
    },

    generateTxnId(orderId) {
      const d = new Date();
      const pad = n => String(n).padStart(2, "0");
      const datePart = `${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}`;
      const timePart = `${pad(d.getHours())}${pad(d.getMinutes())}`;
      const suffix = orderId ? String(orderId).slice(-4) : Math.floor(Math.random()*9000)+1000;
      return `KF-${datePart}-${timePart}-${suffix}`;
    },

    async deleteOrder(id) {
      if (!confirm("Yakin ingin menghapus pesanan ini?")) return;
      await fetch(`${this.backendUrl}/orders/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${this.authToken}` }
      });
      this.latestOrders = this.latestOrders.filter(o => o._id !== id);
      this.salesReport = this.salesReport.filter(o => o._id !== id);
      this.refreshDashboardStats();
    },

    openAddModal() {
      this.editMode = false;
      this.form = { nama: "", harga: 0, kategori: "", keterangan: "", image: "" };
      this.showModal = true;
    },

    openEditModal(food) {
      this.editMode = true;
      this.form = { ...food };
      this.showModal = true;
    },

    closeModal() {
      this.showModal = false;
    },

    async saveFood() {
      if (!this.form.nama || !this.form.harga) {
        alert("Nama & harga wajib diisi!");
        return;
      }

      const method = this.editMode ? "PATCH" : "POST";
      const url = this.editMode
        ? `${this.backendUrl}/foods/${this.form._id}`
        : `${this.backendUrl}/foods`;

      await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.authToken}`,
        },
        body: JSON.stringify(this.form),
      });

      this.showModal = false;
      this.fetchFoods();
    },

    async deleteFood(id) {
      if (!confirm("Hapus menu ini?")) return;
      await fetch(`${this.backendUrl}/foods/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${this.authToken}` },
      });
      this.fetchFoods();
    },

    // --- Chart: Dashboard (Weekly sales) ---
    async renderDashboardChart() {
      // pastikan canvas ada di DOM
      await this.$nextTick();

      // hanya render bila halaman dashboard aktif
      if (this.page !== "dashboard") return;

      const canvas = document.getElementById("salesChart");
      if (!canvas) {
        // canvas belum ada di DOM (mis: tampilannya belum render) -> abort
        return;
      }

      // jika ada chart sebelumnya, destroy hanya jika canvas masih ada
      if (this.dashboardChartInstance) {
        try {
          if (this.dashboardChartInstance.canvas) this.dashboardChartInstance.destroy();
        } catch (e) { /* ignore destroy error */ }
        this.dashboardChartInstance = null;
      }

      // Buat chart baru (gunakan elemen canvas langsung)
      try {
        this.dashboardChartInstance = new Chart(canvas, {
          type: "line",
          data: {
            labels: ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"],
            datasets: [
              {
                label: "Penjualan",
                data: [120, 150, 180, 220, 200, 250, 190],
                tension: 0.4,
                borderWidth: 3,
                fill: false,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              y: { beginAtZero: true }
            }
          }
        });
      } catch (err) {
        console.error("Gagal render dashboard chart:", err);
      }
    },

    // --- Chart: Sales report (per day) ---
    async renderSalesReportChart() {
      await this.$nextTick();

      if (this.page !== "reports") return;

      // destroy existing safely
      if (this.reportChartInstance) {
        try {
          if (this.reportChartInstance.canvas) this.reportChartInstance.destroy();
        } catch (e) { /* noop */ }
        this.reportChartInstance = null;
      }

      const grouped = {};
      this.salesReport.forEach(o => {
        const d = new Date(o.createdAt).toLocaleDateString("id-ID");
        grouped[d] = (grouped[d] || 0) + (Number(o.amount) || 0);
      });

      const canvas = document.getElementById("salesReportChart");
      if (!canvas) return;

      try {
        // gunakan context untuk fleksibilitas
        const ctx = canvas.getContext("2d");
        this.reportChartInstance = new Chart(ctx, {
          type: "bar",
          data: {
            labels: Object.keys(grouped),
            datasets: [
              {
                type: "line",
                label: "Total Penjualan (Line)",
                data: Object.values(grouped),
                borderWidth: 3,
                tension: 0.4,
                fill: false,
              },
              {
                type: "bar",
                label: "Total Penjualan (Bar)",
                data: Object.values(grouped),
                borderWidth: 1,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: { y: { beginAtZero: true } }
          }
        });
      } catch (err) {
        console.error("Gagal render sales report chart:", err);
      }
    },

    /* ----------------------- PRINT / RECEIPT ----------------------- */
    printReceipt() {
      const printArea = document.getElementById("printArea");
      if (!printArea) return alert("Area cetak tidak ditemukan.");
      const printContents = printArea.outerHTML;
      const styles = `
        <style>
          body { font-family: monospace; padding:10px; }
          .receipt-box { width: 320px; margin: 0 auto; }
          hr { border-top: 1px dashed #666; }
          .small { font-size:12px; }
          .total-row { font-size:14px; font-weight:700; }
        </style>
      `;
      const w = window.open("", "_blank", "width=400,height=600");
      w.document.write(`<html><head><title>Struk Karts Foods</title>${styles}</head><body>${printContents}</body></html>`);
      w.document.close();
      w.focus();
      setTimeout(() => {
        w.print();
        w.close();
      }, 500);
    },

    closeReceipt() {
      this.showReceipt = false;
    },

    formatDate(d) {
      try {
        return new Date(d).toLocaleString("id-ID");
      } catch {
        return d;
      }
    },

    formatRupiah(v) {
      return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
      }).format(Number(v) || 0);
    }
  }
};
</script>

<style scoped>
/* Layout */
.cashier-layout { display:flex; height:100vh; background:#f5f6fa; }
.sidebar { width:260px; background:#1c2635; color:white; padding-top:25px; display:flex; flex-direction:column; }
.sidebar-header .brand { text-align:center; font-weight:bold; }
.menu { list-style:none; padding:0; margin-top:30px; }
.menu li { padding:14px 25px; font-size:16px; cursor:pointer; display:flex; gap:12px; align-items:center; transition:0.3s; }
.menu li:hover, .menu li.active { background:#2e4053; }
.content { flex:1; overflow-y:auto; padding-bottom:60px; }
.topbar { background:white; height:70px; border-bottom:1px solid #e5e5e5; }
.user-avatar { width:40px; height:40px; border-radius:50%; }

.card-summary { padding:20px; border-radius:14px; color:white; position:relative; overflow:hidden; }
.card-summary .icon { position:absolute; right:20px; top:20px; font-size:30px; opacity:0.3; }
.card-summary.blue { background:#4b7bec; }
.card-summary.green { background:#20bf6b; }
.card-summary.orange { background:#fa8231; }
.chart-card canvas { width:100% !important; height:260px !important; }
.table-responsive { overflow-x:auto; }

/* FOOD CARD */
.food-card { border-radius:14px; overflow:hidden; }
.food-img { height:180px; object-fit:cover; }

/* MODAL */
.modal-bg {
  position:fixed; top:0; left:0; right:0; bottom:0;
  background:rgba(0,0,0,0.4);
  display:flex; align-items:center; justify-content:center;
  z-index:9999;
}
.modal-box {
  width:400px; background:white; padding:25px;
  border-radius:12px;
}

/* ========== RECEIPT STYLES ========== */
.receipt-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 99999;
  padding: 20px;
  font-weight: 700;
  margin-top: 6px;
}

.receipt-actions {
  margin-top: 10px;
}

/* print specific */
@media print {
  body * { visibility: hidden; }
  #printArea, #printArea * { visibility: visible; }
  #printArea { position: absolute; left: 0; top: 0; width: 100%; }
}
</style>
