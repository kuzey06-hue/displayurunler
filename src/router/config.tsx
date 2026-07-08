import { lazy, Suspense } from "react";
import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import ProductsPage from "../pages/products/page";
import ProductDetailPage from "../pages/product-detail/page";
import AboutPage from "../pages/about/page";
import ReferencesPage from "../pages/references/page";
import FaqPage from "../pages/faq/page";
import BlogPage from "../pages/blog/page";
import BlogDetailPage from "../pages/blog/detail/page";
import { ProtectedRoute } from "../lib/auth";

// Admin panel — ayrı chunk (public bundle şişmesin)
const AdminLayout = lazy(() => import("../pages/admin/AdminLayout"));
const AdminLogin = lazy(() => import("../pages/admin/login/page"));
const AdminDashboard = lazy(() => import("../pages/admin/dashboard/page"));
const AdminProducts = lazy(() => import("../pages/admin/products/page"));
const AdminCategories = lazy(() => import("../pages/admin/categories/page"));
const AdminUsageAreas = lazy(() => import("../pages/admin/usage-areas/page"));
const AdminBlog = lazy(() => import("../pages/admin/blog/page"));
const AdminFaq = lazy(() => import("../pages/admin/faq/page"));
const AdminReferences = lazy(() => import("../pages/admin/references/page"));
const AdminLeads = lazy(() => import("../pages/admin/leads/page"));
const AdminHomepage = lazy(() => import("../pages/admin/homepage/page"));
const AdminSettings = lazy(() => import("../pages/admin/settings/page"));

const fallback = (
  <div className="min-h-screen flex items-center justify-center">
    <div className="w-8 h-8 border-2 border-[#E63329] border-t-transparent rounded-full animate-spin" />
  </div>
);

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/urunler",
    element: <ProductsPage />,
  },
  {
    path: "/urunler/:kategori",
    element: <ProductsPage />,
  },
  {
    path: "/kullanim/:alan",
    element: <ProductsPage />,
  },
  {
    path: "/urun/:slug",
    element: <ProductDetailPage />,
  },
  {
    path: "/hakkimizda",
    element: <AboutPage />,
  },
  {
    path: "/referanslar",
    element: <ReferencesPage />,
  },
  {
    path: "/sss",
    element: <FaqPage />,
  },
  {
    path: "/blog",
    element: <BlogPage />,
  },
  {
    path: "/blog/:slug",
    element: <BlogDetailPage />,
  },

  // ---------- Admin ----------
  {
    path: "/admin",
    element: <Suspense fallback={fallback}><AdminLogin /></Suspense>,
  },
  {
    path: "/admin",
    element: <ProtectedRoute><Suspense fallback={fallback}><AdminLayout /></Suspense></ProtectedRoute>,
    children: [
      { path: "dashboard", element: <Suspense fallback={fallback}><AdminDashboard /></Suspense> },
      { path: "products", element: <Suspense fallback={fallback}><AdminProducts /></Suspense> },
      { path: "categories", element: <Suspense fallback={fallback}><AdminCategories /></Suspense> },
      { path: "usage-areas", element: <Suspense fallback={fallback}><AdminUsageAreas /></Suspense> },
      { path: "blog", element: <Suspense fallback={fallback}><AdminBlog /></Suspense> },
      { path: "faq", element: <Suspense fallback={fallback}><AdminFaq /></Suspense> },
      { path: "references", element: <Suspense fallback={fallback}><AdminReferences /></Suspense> },
      { path: "leads", element: <Suspense fallback={fallback}><AdminLeads /></Suspense> },
      { path: "homepage", element: <Suspense fallback={fallback}><AdminHomepage /></Suspense> },
      { path: "settings", element: <Suspense fallback={fallback}><AdminSettings /></Suspense> },
    ],
  },

  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
