import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import ContactForm from '@/components/ContactForm'; // Import it
import ProblemRelief from '@/components/ProblemRelief';
import HowItWorks from '@/components/HowItWorks';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="bg-solar-blue">
        <Hero />
        <div className='mt-36'/>
        <Services />
        <ProblemRelief />
        <HowItWorks/>
        <ContactForm /> {/* Add it here */}
        
        <footer className="py-12 bg-white border-t border-slate-100 text-center">
          <p className="text-slate-500 text-sm">© 2026 Lumina Solar Solutions. Built by X0X0.</p>
        </footer>
      </main>
    </>
  );
}