import { Benefits } from "@/components/Benefits";
import { CTA } from "@/components/CTA";
import { Hero } from "@/components/Hero";
import { Testimonials } from "@/components/Testimonials";

export default function Home() {
  return (
    <main className="min-h-screen bg-white selection:bg-orange-200">
      <Hero />
      <Benefits />
      <Testimonials />
      <CTA />

      <footer className="bg-orange-50 py-8 border-t border-orange-100 text-center text-gray-500 text-sm">
        <div className="container mx-auto px-4">
          <p>© {new Date().getFullYear()} FoodieDogs. Todos los derechos reservados.</p>
          <p className="mt-2">Hecho con ❤️ para los perros.</p>
        </div>
      </footer>
    </main>
  );
}
