import Container from '@/components/common/Container'
import CategoryProducts from '@/components/home/CategoryProducts'
import ContactCard from '@/components/home/ContactCard'
import Hero from '@/components/home/Hero'
import Reviews from '@/components/home/Reviews'

export default function Home() {
  return (
    <>
      <Hero />
      <Container>
        <CategoryProducts />
      </Container>
      <Reviews />
      <ContactCard />
    </>
  )
}
