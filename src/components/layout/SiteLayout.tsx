import Loader from '@/components/common/Loader'
import { Outlet, useLocation } from 'react-router-dom'
import Container from '@/components/common/Container'
import { useCatalog } from '@/store/catalog'
import Announcement from './Announcement'
import CartDrawer from './CartDrawer'
import Footer from './Footer'
import Header from './Header'
import Popup from './Popup'
import WhatsAppChat from './WhatsAppChat'

export default function SiteLayout() {
  // The home page has full width sections, so it handles its own containers.
  const isHome = useLocation().pathname === '/'
  const ready = useCatalog((s) => s.ready)

  return (
    <div className="flex min-h-screen flex-col">
      <Announcement />
      <Header />
      <main className="flex-1">
        {!ready ? (
          <Loader />
        ) : isHome ? (
          <Outlet />
        ) : (
          <Container className="py-10 md:py-14"><Outlet /></Container>
        )}
      </main>
      <Footer />
      <CartDrawer />
      <WhatsAppChat />
      <Popup />
    </div>
  )
}
