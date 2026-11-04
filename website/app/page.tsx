import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Factory, Leaf, ShieldCheck, Truck, Phone, Mail, MapPin } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 dark:bg-zinc-950 dark:text-zinc-100">
      {/* --- Navigation Bar --- */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-zinc-900/80 border-b border-slate-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-amber-500 text-white p-2 rounded-xl shadow-md">
              <Factory className="h-6 w-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Ranhiru <span className="text-amber-600 dark:text-amber-500">Rice Mills</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 font-medium text-slate-600 dark:text-zinc-300">
            <a href="#about" className="hover:text-amber-600 transition-colors">About Us</a>
            <a href="#products" className="hover:text-amber-600 transition-colors">Our Products</a>
            <a href="#quality" className="hover:text-amber-600 transition-colors">Quality</a>
            <a href="#contact" className="hover:text-amber-600 transition-colors">Contact</a>
          </nav>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-amber-500 transition-all"
          >
            Get In Touch
          </a>
        </div>
      </header>

      {/* --- Hero Section --- */}
      <section className="relative overflow-hidden bg-gradient-to-b from-amber-50/50 via-white to-slate-50 dark:from-zinc-900 dark:via-zinc-950 dark:to-zinc-950 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col items-start gap-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-800 px-4 py-1.5 text-xs font-semibold text-amber-800 dark:text-amber-300">
              <Leaf className="w-3.5 h-3.5" /> 100% Premium Quality Rice
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
              Nourishing Families with <span className="text-amber-600 dark:text-amber-500">Pure & Farm-Fresh</span> Rice
            </h1>
            <p className="text-lg text-slate-600 dark:text-zinc-400 max-w-xl">
              At Ranhiru Rice Mills, we process state-of-the-art grain varieties using modern milling technology to deliver fresh, nutritious, and perfectly polished rice directly from lush paddy fields to your kitchen.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#products"
                className="inline-flex items-center gap-2 rounded-full bg-amber-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-amber-600/25 hover:bg-amber-500 transition-all"
              >
                Explore Varieties <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-7 py-3.5 text-base font-medium text-slate-800 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-all"
              >
                Bulk Orders
              </a>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="relative w-full max-w-lg aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-zinc-800 bg-slate-200 dark:bg-zinc-800">
              <Image
                src="https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=1000"
                alt="Ranhiru Premium Rice"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* --- Feature Highlights --- */}
      <section className="py-12 bg-white dark:bg-zinc-900 border-y border-slate-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-amber-100 dark:bg-amber-950/50 text-amber-600 rounded-2xl">
              <Leaf className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-lg text-slate-900 dark:text-white">100% Organic & Natural</h3>
              <p className="text-sm text-slate-600 dark:text-zinc-400 mt-1">Sourced directly from local farmers practicing sustainable agriculture.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="p-3 bg-amber-100 dark:bg-amber-950/50 text-amber-600 rounded-2xl">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-lg text-slate-900 dark:text-white">Advanced Milling</h3>
              <p className="text-sm text-slate-600 dark:text-zinc-400 mt-1">Modern cleaning, sorting, and husking systems for clean grains.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="p-3 bg-amber-100 dark:bg-amber-950/50 text-amber-600 rounded-2xl">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-lg text-slate-900 dark:text-white">Island-wide Distribution</h3>
              <p className="text-sm text-slate-600 dark:text-zinc-400 mt-1">Reliable supply chains for retail stores, supermarkets, and wholesale buyers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- Product Showcase --- */}
      <section id="products" className="py-24 bg-slate-50 dark:bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Our Premium Rice Products
            </h2>
            <p className="mt-4 text-slate-600 dark:text-zinc-400">
              Carefully processed and packed to maintain natural aroma, taste, and nutrition.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Samba Rice",
                type: "White / Red Samba",
                desc: "Small grain, highly aromatic, and perfect for daily meal traditions.",
                img: "https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?auto=format&fit=crop&q=80&w=600",
              },
              {
                name: "Nadu Rice",
                type: "Steamed / Parboiled",
                desc: "Nutritious medium grain rice packed with natural fiber and rich flavor.",
                img: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=600",
              },
              {
                name: "Keeri Samba",
                type: "Premium Super Quality",
                desc: "Distinctive fine grain rice favoured for special feasts and celebratory dishes.",
                img: "https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&q=80&w=600",
              },
            ].map((product, idx) => (
              <div key={idx} className="bg-white dark:bg-zinc-900 rounded-3xl border border-slate-200 dark:border-zinc-800 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col">
                <div className="relative h-56 bg-slate-100 dark:bg-zinc-800">
                  <Image src={product.img} alt={product.name} fill className="object-cover" />
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <span className="text-xs font-semibold text-amber-600 dark:text-amber-500 uppercase tracking-wider">{product.type}</span>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1">{product.name}</h3>
                    <p className="text-sm text-slate-600 dark:text-zinc-400 mt-2">{product.desc}</p>
                  </div>
                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-zinc-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Available in 5kg, 10kg & 25kg
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Contact & Inquiry Section --- */}
      <section id="contact" className="py-24 bg-white dark:bg-zinc-900 border-t border-slate-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">Get In Touch With Us</h2>
            <p className="mt-4 text-slate-600 dark:text-zinc-400">
              Interested in wholesale inquiries, distributorship, or bulk orders? Reach out to our team today.
            </p>

            <div className="mt-8 space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-amber-100 dark:bg-amber-950/50 text-amber-600 rounded-2xl">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-zinc-500 font-medium">Call Us</p>
                  <p className="text-base font-semibold text-slate-900 dark:text-white">+94 77 123 4567</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 bg-amber-100 dark:bg-amber-950/50 text-amber-600 rounded-2xl">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-zinc-500 font-medium">Email Us</p>
                  <p className="text-base font-semibold text-slate-900 dark:text-white">info@ranhiruricemills.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 bg-amber-100 dark:bg-amber-950/50 text-amber-600 rounded-2xl">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-zinc-500 font-medium">Location</p>
                  <p className="text-base font-semibold text-slate-900 dark:text-white">Main Industrial Zone, Sri Lanka</p>
                </div>
              </div>
            </div>
          </div>

          <form className="bg-slate-50 dark:bg-zinc-950 p-8 rounded-3xl border border-slate-200 dark:border-zinc-800 space-y-4">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Send an Inquiry</h3>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-zinc-300 mb-1">Your Name</label>
              <input type="text" placeholder="John Doe" className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-amber-500 outline-none transition-all" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-zinc-300 mb-1">Phone Number</label>
              <input type="tel" placeholder="+94 7X XXX XXXX" className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-amber-500 outline-none transition-all" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-zinc-300 mb-1">Message / Order Details</label>
              <textarea rows={4} placeholder="Specify rice type, quantity, or general inquiry..." className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-amber-500 outline-none transition-all"></textarea>
            </div>
            <button type="submit" className="w-full bg-amber-600 hover:bg-amber-500 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-amber-600/20 transition-all">
              Submit Inquiry
            </button>
          </form>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Factory className="h-6 w-6 text-amber-500" />
            <span className="text-xl font-bold text-white">Ranhiru Rice Mills</span>
          </div>
          <p className="text-sm">© {new Date().getFullYear()} Ranhiru Rice Mills (Pvt) Ltd. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}