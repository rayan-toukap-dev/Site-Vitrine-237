import {Hero} from "@/components/Hero"
import {Services} from "@/components/Services"
import {ContactForm} from "@/components/ContactForm"
export default function Home(){

  return (
    <main className="min-h-screen bg-black text-white">
      <Hero />
      <Services />
      <ContactForm />
    </main>
  )
}