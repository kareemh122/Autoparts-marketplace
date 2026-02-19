/**
 * pages.config.js - Page routing configuration
 *
 * This file is AUTO-GENERATED. Do not add imports or modify PAGES manually.
 * Pages are auto-registered when you create files in the ./pages/ folder.
 *
 * THE ONLY EDITABLE VALUE: mainPage
 * This controls which page is the landing page (shown when users visit the app).
 *
 * Example file structure:
 *
 *   import HomePage from './pages/HomePage';
 *   import Dashboard from './pages/Dashboard';
 *   import Settings from './pages/Settings';
 *
 *   export const PAGES = {
 *       "HomePage": HomePage,
 *       "Dashboard": Dashboard,
 *       "Settings": Settings,
 *   }
 *
 *   export const pagesConfig = {
 *       mainPage: "HomePage",
 *       Pages: PAGES,
 *   };
 *
 * Example with Layout (wraps all pages):
 *
 *   import Home from './pages/Home';
 *   import Settings from './pages/Settings';
 *   import __Layout from './Layout.jsx';
 *
 *   export const PAGES = {
 *       "Home": Home,
 *       "Settings": Settings,
 *   }
 *
 *   export const pagesConfig = {
 *       mainPage: "Home",
 *       Pages: PAGES,
 *       Layout: __Layout,
 *   };
 *
 * To change the main page from HomePage to Dashboard, use find_replace:
 *   Old: mainPage: "HomePage",
 *   New: mainPage: "Dashboard",
 *
 * The mainPage value must match a key in the PAGES object exactly.
 */
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Categories from "./pages/Categories";
import Orders from "./pages/Orders";
import Wishlist from "./pages/Wishlist";
import OrderConfirmation from "./pages/OrderConfirmation";
import Account from "./pages/Account";
import Deals from "./pages/Deals";
import Contact from "./pages/Contact";
import AdminDashboard from "./pages/AdminDashboard";
import AdminProducts from "./pages/AdminProducts";
import AdminOrders from "./pages/AdminOrders";
import AdminReviews from "./pages/AdminReviews";
import AdminPromoCodes from "./pages/AdminPromoCodes";
import AdminCustomers from "./pages/AdminCustomers";
import AdminSettings from "./pages/AdminSettings";
import AdminAnalytics from "./pages/AdminAnalytics";
import Blog from "./pages/Blog";
import BlogDetail from "./pages/BlogDetail";
import Maintenance from "./pages/Maintenance";
import OrderDetail from "./pages/OrderDetail";
import MyReviews from "./pages/MyReviews";
import AdminArticles from "./pages/AdminArticles";
import SearchResults from "./pages/SearchResults";
import Login from "./pages/Login";
import AdminAuditLogs from "./pages/AdminAuditLogs";
import AdminTickets from "./pages/AdminTickets";
import AdminReports from "./pages/AdminReports";
import __Layout from "./Layout.jsx";

export const PAGES = {
  Home: Home,
  Products: Products,
  ProductDetail: ProductDetail,
  Cart: Cart,
  Checkout: Checkout,
  Categories: Categories,
  Orders: Orders,
  Wishlist: Wishlist,
  OrderConfirmation: OrderConfirmation,
  Account: Account,
  Deals: Deals,
  Contact: Contact,
  AdminDashboard: AdminDashboard,
  AdminProducts: AdminProducts,
  AdminOrders: AdminOrders,
  AdminReviews: AdminReviews,
  AdminPromoCodes: AdminPromoCodes,
  AdminCustomers: AdminCustomers,
  AdminSettings: AdminSettings,
  AdminAnalytics: AdminAnalytics,
  Blog: Blog,
  BlogDetail: BlogDetail,
  Maintenance: Maintenance,
  OrderDetail: OrderDetail,
  MyReviews: MyReviews,
  AdminArticles: AdminArticles,
  SearchResults: SearchResults,
  Login: Login,
  AdminAuditLogs: AdminAuditLogs,
  AdminTickets: AdminTickets,
  AdminReports: AdminReports,
};

export const pagesConfig = {
  mainPage: "Home",
  Pages: PAGES,
  Layout: __Layout,
};
