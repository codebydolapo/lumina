import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import ContactForm from '@/components/ContactForm'; // Import it

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="bg-solar-blue">
        <Hero />
        <Services />
        <ContactForm /> {/* Add it here */}
        
        <footer className="py-12 bg-white border-t border-slate-100 text-center">
          <p className="text-slate-500 text-sm">© 2026 Lumina Solar Solutions. Built by X0X0.</p>
        </footer>
      </main>
    </>
  );
}