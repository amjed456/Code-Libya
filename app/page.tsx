import Hero from "@/components/hero"
import Services from "@/components/services"
import Portfolio from "@/components/portfolio"
import Stats from "@/components/stats"
import Contact from "@/components/contact"
import Loader from "@/components/loader"
import LanguageSwitcher from "@/components/language-switcher"

export default function Home() {
  return (
    <>
      <LanguageSwitcher />
      <Loader />
      <Hero />
      <Services />
      <Portfolio />
      <Stats />
      <Contact />
    </>
  )
}
