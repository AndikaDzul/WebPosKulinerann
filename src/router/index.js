// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router';

// 🔐 Auth (User)
import Login from '../views/Login.vue';
import Signup from '../views/Signup.vue';

// 📱 User Pages
import Home from '../views/Home.vue';
import Foods from '../views/Foods.vue';
import FoodDetail from '../views/FoodDetail.vue';
import Drinks from '../views/Drinks.vue';
import DrinkDetail from '../views/DrinkDetail.vue';
import Cart from '../views/Cart.vue';
import About from '../views/About.vue';
import Profile from '../views/Profile.vue';
import SettingsPage from '../views/SettingsPage.vue';
import Scan from '../views/Scan.vue';
import BarcodeScanner from '../views/BarcodeScanner.vue';
import ShowBarcode from '../views/ShowBarcode.vue';
import SalesReport from '../views/SalesReport.vue';
import OrderHistory from '../views/OrderHistory.vue'; // ✅ import OrderHistory

// 👨‍🍳 Kasir
import LoginCashier from '../views/LoginCashier.vue';
import CashierDashboard from '../views/CashierDashboard.vue';

// 👩‍🍳 Admin / Manajemen Menu
import MenuManagement from '../views/MenuManagement.vue'; // ✅ import MenuManagement

const routes = [
  { path: '/', redirect: '/login' },

  // USER AUTH
  { path: '/login', name: 'Login', component: Login },
  { path: '/signup', name: 'Signup', component: Signup },

  // USER PAGES
  { path: '/home', name: 'Home', component: Home, meta: { requiresAuth: true } },
  { path: '/foods', name: 'Foods', component: Foods, meta: { requiresAuth: true } },
  { path: '/foods/:id', name: 'FoodDetail', component: FoodDetail, meta: { requiresAuth: true } },
  { path: '/drinks', name: 'Drinks', component: Drinks, meta: { requiresAuth: true } },
  { path: '/drinks/:id', name: 'DrinkDetail', component: DrinkDetail, meta: { requiresAuth: true } },
  { path: '/cart', name: 'Cart', component: Cart, meta: { requiresAuth: true } },
  { path: '/about', name: 'About', component: About, meta: { requiresAuth: true } },
  { path: '/profile', name: 'Profile', component: Profile, meta: { requiresAuth: true } },
  { path: '/settings', name: 'SettingsPage', component: SettingsPage, meta: { requiresAuth: true } },
  { path: '/sales-report', name: 'SalesReport', component: SalesReport, meta: { requiresAuth: true } },

  // Scan
  { path: '/scan', name: 'Scan', component: Scan, meta: { requiresAuth: true } },
  { path: '/scanner', name: 'BarcodeScanner', component: BarcodeScanner, meta: { requiresAuth: true } },
  { path: '/show-barcode', name: 'ShowBarcode', component: ShowBarcode, meta: { requiresAuth: true } },

  // ✅ Order History
  { path: '/order-history', name: 'OrderHistory', component: OrderHistory, meta: { requiresAuth: true } },

  // 👩‍🍳 Menu Management (Admin)
  { path: '/menu-management', name: 'MenuManagement', component: MenuManagement, meta: { requiresAuth: true } },

  // KASIR LOGIN
  { path: '/login-cashier', name: 'LoginCashier', component: LoginCashier },

  // KASIR DASHBOARD
  {
    path: '/cashier-dashboard',
    name: 'CashierDashboard',
    component: CashierDashboard,
    meta: { requiresCashierAuth: true },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// =========================
// GLOBAL GUARD
// =========================

router.beforeEach((to, from, next) => {
  const userToken = localStorage.getItem('auth');              // Token user biasa
  const cashierToken = localStorage.getItem('auth_cashier');   // Token kasir

  // User protection
  if (to.meta.requiresAuth && !userToken) {
    return next('/login');
  }

  // Cashier protection
  if (to.meta.requiresCashierAuth && !cashierToken) {
    return next('/login-cashier');
  }

  // Prevent user accessing login again
  if ((to.path === '/login' || to.path === '/signup') && userToken) {
    return next('/home');
  }

  // Prevent cashier revisiting login
  if (to.path === '/login-cashier' && cashierToken) {
    return next('/cashier-dashboard');
  }

  next();
});

export default router;
