import Loader from '@/components/common/Loader'
import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import ScrollToTop from '@/components/layout/ScrollToTop'
import SiteLayout from '@/components/layout/SiteLayout'
import { infoPages } from '@/data/content'
import About from '@/pages/About'
import Cart from '@/pages/Cart'
import Contact from '@/pages/Contact'
import Home from '@/pages/Home'
import Info from '@/pages/Info'
import NotFound from '@/pages/NotFound'
import ProductPage from '@/pages/Product'
import Shop from '@/pages/Shop'

// The admin panel is only downloaded when somebody opens /admin.
const AdminLayout = lazy(() => import('@/components/layout/AdminLayout'))
const Categories = lazy(() => import('@/pages/admin/Categories'))
const Dashboard = lazy(() => import('@/pages/admin/Dashboard'))
const Login = lazy(() => import('@/pages/admin/Login'))
const ProductForm = lazy(() => import('@/pages/admin/ProductForm'))
const Products = lazy(() => import('@/pages/admin/Products'))
const Reviews = lazy(() => import('@/pages/admin/Reviews'))
const Settings = lazy(() => import('@/pages/admin/Settings'))

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<Loader />}>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<Home />} />
          <Route path="shop" element={<Shop />} />
          <Route path="category/:slug" element={<Shop />} />
          <Route path="product/:slug" element={<ProductPage />} />
          <Route path="cart" element={<Cart />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          {Object.entries(infoPages).map(([path, page]) => (
            <Route key={path} path={path} element={<Info page={page} />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Route>

        <Route path="admin/login" element={<Login />} />
        <Route path="admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="products" element={<Products />} />
          <Route path="products/new" element={<ProductForm />} />
          <Route path="products/:id" element={<ProductForm />} />
          <Route path="categories" element={<Categories />} />
          <Route path="reviews" element={<Reviews />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
      </Suspense>
    </>
  )
}
