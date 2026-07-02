import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import {
  Battery,
  Shield,
  Zap,
  Leaf,
  Wifi,
  Clock,
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  ArrowRight,
  Check,
  Star,
  Timer,
  Gauge,
  Sun,
  Play,
  Award,
  Users,
  ThumbsUp,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', pincode: '' })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      location: 'Mumbai',
      text: "Finally got rid of my old lead-acid battery. The Teru LFP runs my entire home - TV, fridge, fans everything. No more filling water!",
      rating: 5,
    },
    {
      name: 'Priya Sharma',
      location: 'Delhi',
      text: "We face 6-8 hour power cuts daily. Now I get 10+ hours backup silently. Worth every rupee!",
      rating: 5,
    },
    {
      name: 'Amit Patel',
      location: 'Ahmedabad',
      text: "The smart app shows exactly how much backup is left. No guesswork. Very happy with the purchase.",
      rating: 5,
    },
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/95 backdrop-blur-md shadow-md' : 'bg-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2"
            >
              <div className="w-9 h-9 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center shadow-lg shadow-orange-500/30">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900">
                Teru<span className="text-orange-500">Energy</span>
              </span>
            </motion.div>

            <div className="hidden md:flex items-center gap-6">
              <a href="#features" className="text-slate-600 hover:text-orange-500 transition-colors font-medium text-sm">
                Features
              </a>
              <a href="#specs" className="text-slate-600 hover:text-orange-500 transition-colors font-medium text-sm">
                Specifications
              </a>
              <a href="#reviews" className="text-slate-600 hover:text-orange-500 transition-colors font-medium text-sm">
                Reviews
              </a>
              <a
                href="#prebook"
                className="bg-orange-500 text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/30"
              >
                Pre-Book Rs 99
              </a>
            </div>

            <button
              className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6 text-slate-700" /> : <Menu className="w-6 h-6 text-slate-700" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-slate-100"
            >
              <div className="px-4 py-4 space-y-2">
                <a href="#features" className="block py-3 px-4 text-slate-600 hover:bg-slate-50 rounded-lg">
                  Features
                </a>
                <a href="#specs" className="block py-3 px-4 text-slate-600 hover:bg-slate-50 rounded-lg">
                  Specifications
                </a>
                <a href="#reviews" className="block py-3 px-4 text-slate-600 hover:bg-slate-50 rounded-lg">
                  Reviews
                </a>
                <a
                  href="#prebook"
                  className="block w-full text-center bg-orange-500 text-white py-3 rounded-lg font-semibold mt-4"
                >
                  Pre-Book Rs 99
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-16 bg-gradient-to-b from-orange-50 via-white to-white overflow-hidden">
        <div className="absolute top-20 right-0 w-64 h-64 bg-orange-200/40 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-yellow-200/30 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 lg:py-16">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-center mb-6"
          >
            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-1.5 rounded-full text-sm font-medium">
              <Star className="w-4 h-4 fill-orange-400" />
              New Launch 2024
            </div>
          </motion.div>

          {/* Main Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-center mb-8"
          >
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-slate-900 leading-tight mb-4">
              No More Power Cuts.
              <br />
              <span className="text-orange-500">No More Stress.</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto">
              India's first LFP inverter battery with AI-powered BMS. 4X longer life, zero maintenance, 24/7 power backup.
            </p>
          </motion.div>

          {/* Hero Image Area */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="relative max-w-md mx-auto mb-8"
          >
            {/* Product Image Container */}
            <div className="relative aspect-square bg-gradient-to-br from-slate-100 to-slate-50 rounded-3xl overflow-hidden">
              {/* Battery Illustration */}
              <div className="absolute inset-0 flex items-center justify-center p-8">
                <div className="w-48 h-56 sm:w-56 sm:h-64 relative">
                  {/* Battery Body */}
                  <div className="absolute inset-0 bg-gradient-to-b from-slate-700 to-slate-800 rounded-2xl shadow-2xl border border-slate-600">
                    {/* Top Terminal Bar */}
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-20 h-5 bg-slate-600 rounded-t-lg" />

                    {/* Display Screen */}
                    <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-28 h-12 bg-slate-900 rounded-lg border border-slate-600 flex items-center justify-center">
                      <span className="text-emerald-400 font-mono text-lg font-bold">100%</span>
                    </div>

                    {/* LED Indicators */}
                    <div className="absolute top-24 left-1/2 transform -translate-x-1/2 flex gap-1.5">
                      {[...Array(5)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0.3 }}
                          animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{ duration: 1, delay: i * 0.15, repeat: Infinity }}
                          className="w-2 h-2 rounded-full bg-emerald-400 shadow-lg shadow-emerald-400/50"
                        />
                      ))}
                    </div>

                    {/* Energy Wave Animation */}
                    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
                      <motion.div
                        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-20 h-20 rounded-full border-4 border-orange-400/30"
                      />
                      <motion.div
                        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.8, 0.3] }}
                        transition={{ duration: 2, delay: 0.5, repeat: Infinity }}
                        className="absolute inset-0 w-20 h-20 rounded-full border-4 border-orange-400/20"
                      />
                    </div>

                    {/* Brand Label */}
                    <div className="absolute bottom-2 left-0 right-0 text-center">
                      <span className="text-[10px] text-slate-400 font-bold tracking-[0.2em]">TERU ENERGY</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Feature Badges */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                className="absolute right-2 top-1/4 bg-white rounded-xl px-3 py-2 shadow-xl border border-slate-100"
              >
                <div className="flex items-center gap-2">
                  <Timer className="w-5 h-5 text-orange-500" />
                  <div>
                    <p className="text-[10px] text-slate-500">Backup</p>
                    <p className="text-sm font-bold text-slate-900">8+ Hours</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
                className="absolute left-2 bottom-1/4 bg-white rounded-xl px-3 py-2 shadow-xl border border-slate-100"
              >
                <div className="flex items-center gap-2">
                  <Gauge className="w-5 h-5 text-emerald-500" />
                  <div>
                    <p className="text-[10px] text-slate-500">Capacity</p>
                    <p className="text-sm font-bold text-slate-900">200Ah</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="absolute left-1/2 transform -translate-x-1/2 -bottom-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full px-4 py-1.5 text-sm font-semibold shadow-lg"
              >
                Rs 45,000
              </motion.div>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-6"
          >
            <motion.a
              href="#prebook"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-orange-500 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-orange-500/30 hover:bg-orange-600 transition-colors"
            >
              Pre-Book at Rs 99
              <ArrowRight className="w-5 h-5" />
            </motion.a>
            <motion.a
              href="#video"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-100 text-slate-700 px-8 py-4 rounded-xl font-semibold hover:bg-slate-200 transition-colors"
            >
              <Play className="w-5 h-5" />
              Watch Demo
            </motion.a>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-sm text-slate-500"
          >
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-500" />
              Free Installation
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-500" />
              5 Year Warranty
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-500" />
              No Cost EMI
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-slate-900 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
            {[
              { value: '4X', label: 'Longer Life' },
              { value: '3000+', label: 'Charge Cycles' },
              { value: '10,000+', label: 'Happy Homes' },
              { value: '5 Year', label: 'Warranty' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-2xl sm:text-3xl font-bold text-orange-400">{stat.value}</p>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 mb-3">
              Why LFP Technology?
            </h2>
            <p className="text-slate-600 max-w-xl mx-auto">
              Lithium Iron Phosphate is the safest, longest-lasting battery chemistry for home backup
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                icon: Shield,
                title: 'Super Safe',
                desc: 'No fire or explosion risk. LFP is thermally stable even at extreme temperatures.',
                color: 'orange',
                stat: '100% Safe',
              },
              {
                icon: Battery,
                title: '4X Longer Life',
                desc: 'Lasts 10+ years. Replace your battery once, not five times.',
                color: 'emerald',
                stat: '10+ Years',
              },
              {
                icon: Zap,
                title: 'Fast Charging',
                desc: 'Fully charges in 4-5 hours. 3X faster than lead-acid batteries.',
                color: 'yellow',
                stat: '4-5 Hours',
              },
              {
                icon: Leaf,
                title: 'Eco-Friendly',
                desc: 'Zero toxic chemicals. 100% recyclable. Better for the planet.',
                color: 'green',
                stat: '100% Green',
              },
              {
                icon: Wifi,
                title: 'Smart BMS',
                desc: 'AI-powered management. Monitor battery health and backup time via app.',
                color: 'blue',
                stat: 'Always Connected',
              },
              {
                icon: Sun,
                title: 'Solar Ready',
                desc: 'Works seamlessly with solar panels. Store solar energy for later use.',
                color: 'amber',
                stat: 'Solar Compatible',
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -3 }}
                className="bg-slate-50 rounded-2xl p-5 sm:p-6 border border-slate-100 hover:shadow-lg transition-shadow"
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4`}
                  style={{
                    background:
                      feature.color === 'orange'
                        ? '#FFF7ED'
                        : feature.color === 'emerald'
                        ? '#ECFDF5'
                        : feature.color === 'yellow'
                        ? '#FEFCE8'
                        : feature.color === 'green'
                        ? '#F0FDF4'
                        : feature.color === 'blue'
                        ? '#EFF6FF'
                        : '#FFFBEB',
                  }}
                >
                  <feature.icon
                    className={`w-6 h-6`}
                    style={{
                      color:
                        feature.color === 'orange'
                          ? '#EA580C'
                          : feature.color === 'emerald'
                          ? '#059669'
                          : feature.color === 'yellow'
                          ? '#CA8A04'
                          : feature.color === 'green'
                          ? '#16A34A'
                          : feature.color === 'blue'
                          ? '#2563EB'
                          : '#D97706',
                    }}
                  />
                </div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-bold text-slate-900">{feature.title}</h3>
                  <span
                    className="text-xs font-semibold px-2 py-1 rounded-full"
                    style={{
                      background:
                        feature.color === 'orange'
                          ? '#FFF7ED'
                          : feature.color === 'emerald'
                          ? '#ECFDF5'
                          : '#FEFCE8',
                      color:
                        feature.color === 'orange'
                          ? '#EA580C'
                          : feature.color === 'emerald'
                          ? '#059669'
                          : '#CA8A04',
                    }}
                  >
                    {feature.stat}
                  </span>
                </div>
                <p className="text-sm text-slate-600">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-12 sm:py-16 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 mb-3">
              Old vs New Technology
            </h2>
            <p className="text-slate-600 max-w-xl mx-auto">
              See how LFP beats traditional batteries in every way
            </p>
          </motion.div>

          <div className="overflow-x-auto -mx-4 px-4">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr>
                  <th className="text-left py-4 px-4 text-slate-500 font-medium">Feature</th>
                  <th className="text-center py-4 px-4 text-slate-400 font-medium">
                    <span className="bg-slate-100 px-4 py-2 rounded-lg">Lead Acid</span>
                  </th>
                  <th className="text-center py-4 px-4 text-emerald-600 font-bold">
                    <span className="bg-emerald-50 px-4 py-2 rounded-lg">Teru LFP</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Life Span', '2-3 Years', '10+ Years'],
                  ['Charge Cycles', '500-700', '3000+'],
                  ['Charging Time', '10-12 Hours', '4-5 Hours'],
                  ['Maintenance', 'Water Topping', 'Zero'],
                  ['Safety', 'Gas Emission', '100% Safe'],
                  ['Warranty', '1-2 Years', '5 Years'],
                ].map((row, i) => (
                  <motion.tr
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="border-b border-slate-100"
                  >
                    <td className="py-4 px-4 text-slate-600 font-medium">{row[0]}</td>
                    <td className="py-4 px-4 text-center text-slate-400">{row[1]}</td>
                    <td className="py-4 px-4 text-center text-emerald-600 font-semibold">{row[2]}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section id="specs" className="py-12 sm:py-16 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-3">
              Technical Specifications
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              Built with premium components for reliable, long-lasting power
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-1"
            >
              {[
                { label: 'Battery Type', value: 'LiFePO4 (LFP)' },
                { label: 'Rated Capacity', value: '200Ah / 2.4kWh' },
                { label: 'Nominal Voltage', value: '12.8V' },
                { label: 'Cycle Life', value: '3000+ @ 80% DOD' },
                { label: 'Charging Time', value: '4-5 Hours' },
                { label: 'Operating Temp', value: '-20C to 60C' },
                { label: 'Dimensions', value: '450 x 400 x 200 mm' },
                { label: 'Weight', value: '25 kg' },
              ].map((spec, i) => (
                <div
                  key={i}
                  className="flex justify-between items-center py-3 border-b border-slate-700"
                >
                  <span className="text-slate-400">{spec.label}</span>
                  <span className="text-white font-semibold">{spec.value}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { icon: Battery, value: '100%', label: 'Depth of Discharge' },
                { icon: Gauge, value: '98%', label: 'Efficiency' },
                { icon: Shield, value: 'IP65', label: 'Protection' },
                { icon: Sun, value: 'Yes', label: 'Solar Compatible' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="bg-slate-800 rounded-xl p-5 text-center"
                >
                  <item.icon className="w-7 h-7 text-orange-400 mx-auto mb-3" />
                  <p className="text-2xl font-bold text-white mb-1">{item.value}</p>
                  <p className="text-xs text-slate-400">{item.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 mb-3">
              What Our Customers Say
            </h2>
            <div className="flex items-center justify-center gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              ))}
              <span className="text-slate-600 ml-2">4.9/5 from 1000+ reviews</span>
            </div>
          </motion.div>

          <div className="relative max-w-3xl mx-auto">
            <div className="overflow-hidden">
              <motion.div
                animate={{ x: `-${activeTestimonial * 100}%` }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="flex"
              >
                {testimonials.map((testimonial, i) => (
                  <div key={i} className="w-full flex-shrink-0 px-4">
                    <div className="bg-slate-50 rounded-2xl p-6 sm:p-8">
                      <div className="flex items-center gap-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, j) => (
                          <Star key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        ))}
                      </div>
                      <p className="text-slate-600 text-lg mb-6">{testimonial.text}</p>
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                          {testimonial.name[0]}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">{testimonial.name}</p>
                          <p className="text-sm text-slate-500">{testimonial.location}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            <div className="flex items-center justify-center gap-4 mt-6">
              <button
                onClick={() => setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-slate-600" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveTestimonial(i)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      i === activeTestimonial ? 'bg-orange-500' : 'bg-slate-300'
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={() => setActiveTestimonial((prev) => (prev + 1) % testimonials.length)}
                className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-slate-600" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Cost Savings */}
      <section className="py-12 sm:py-16 bg-gradient-to-b from-orange-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 mb-3">
              Save Rs 30,000 Over 10 Years
            </h2>
            <p className="text-slate-600 max-w-xl mx-auto">
              One LFP battery outlasts five lead-acid batteries
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto">
            {[
              {
                title: 'Lead-Acid',
                initial: 'Rs 15,000',
                replacements: '4',
                total: 'Rs 75,000',
                years: '8 years',
                highlight: false,
              },
              {
                title: 'Tubular',
                initial: 'Rs 20,000',
                replacements: '3',
                total: 'Rs 60,000',
                years: '8 years',
                highlight: false,
              },
              {
                title: 'Teru LFP',
                initial: 'Rs 45,000',
                replacements: '0',
                total: 'Rs 45,000',
                years: '10+ years',
                highlight: true,
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`rounded-2xl p-6 ${
                  item.highlight
                    ? 'bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-xl shadow-orange-500/30'
                    : 'bg-white border border-slate-200'
                }`}
              >
                <h3 className={`text-lg font-bold mb-4 ${item.highlight ? 'text-white' : 'text-slate-900'}`}>
                  {item.title}
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className={item.highlight ? 'text-orange-100' : 'text-slate-500'}>Initial Cost</span>
                    <span className={`font-semibold ${item.highlight ? 'text-white' : 'text-slate-600'}`}>
                      {item.initial}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className={item.highlight ? 'text-orange-100' : 'text-slate-500'}>Replacements</span>
                    <span className={`font-semibold ${item.highlight ? 'text-white' : 'text-slate-600'}`}>
                      {item.replacements} times
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className={item.highlight ? 'text-orange-100' : 'text-slate-500'}>Life</span>
                    <span className={`font-semibold ${item.highlight ? 'text-white' : 'text-slate-600'}`}>
                      {item.years}
                    </span>
                  </div>
                  <div
                    className={`pt-3 border-t ${item.highlight ? 'border-orange-400' : 'border-slate-200'} flex justify-between`}
                  >
                    <span className={`font-medium ${item.highlight ? 'text-orange-100' : 'text-slate-500'}`}>
                      Total 10 Year Cost
                    </span>
                    <span className={`text-xl font-bold ${item.highlight ? 'text-white' : 'text-slate-900'}`}>
                      {item.total}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pre-Booking Form */}
      <section id="prebook" className="py-12 sm:py-16 lg:py-20 bg-slate-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-flex items-center gap-2 bg-orange-500/20 text-orange-400 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <Zap className="w-4 h-4" />
                Limited Time Offer
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                Pre-Book at Rs 99 Only
              </h2>
              <p className="text-slate-400 text-lg mb-8">
                Reserve your Teru LFP Battery today. Fully refundable deposit with priority delivery and exclusive launch discount.
              </p>

              <div className="space-y-4">
                {[
                  { icon: Award, text: 'Priority Delivery' },
                  { icon: ThumbsUp, text: 'Rs 1000 Launch Discount' },
                  { icon: Users, text: 'Exclusive Community Access' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-orange-400" />
                    </div>
                    <span className="text-slate-300">{item.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-2xl">
                <AnimatePresence mode="wait">
                  {isSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="text-center py-8"
                    >
                      <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Check className="w-8 h-8 text-emerald-600" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">Thank You!</h3>
                      <p className="text-slate-600">We will call you within 24 hours.</p>
                    </motion.div>
                  ) : (
                    <motion.form
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-4"
                    >
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
                          placeholder="Enter your name"
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1.5">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
                          placeholder="+91 XXXXX XXXXX"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
                          Email Address
                        </label>
                        <input
                          type="email"
                          id="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
                          placeholder="your@email.com (optional)"
                        />
                      </div>
                      <div>
                        <label htmlFor="pincode" className="block text-sm font-medium text-slate-700 mb-1.5">
                          Pincode *
                        </label>
                        <input
                          type="text"
                          id="pincode"
                          required
                          maxLength={6}
                          value={formData.pincode}
                          onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all"
                          placeholder="Enter 6-digit pincode"
                        />
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        type="submit"
                        className="w-full bg-orange-500 text-white py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/30"
                      >
                        Reserve Now - Rs 99 Only
                      </motion.button>

                      <div className="flex items-center justify-center gap-4 text-sm text-slate-500">
                        <div className="flex items-center gap-1">
                          <Shield className="w-4 h-4" />
                          Secure
                        </div>
                        <div className="flex items-center gap-1">
                          <Check className="w-4 h-4" />
                          100% Refundable
                        </div>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-white py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold">
                  Teru<span className="text-orange-500">Energy</span>
                </span>
              </div>
              <p className="text-slate-400 text-sm">
                India's first AI-powered LFP inverter battery for true 24/7 home backup.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-slate-200">Products</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a href="#" className="hover:text-orange-400 transition-colors">
                    LFP Inverter Battery
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-orange-400 transition-colors">
                    Solar Batteries
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-orange-400 transition-colors">
                    Smart BMS
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-slate-200">Support</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a href="#" className="hover:text-orange-400 transition-colors">
                    Installation Guide
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-orange-400 transition-colors">
                    Warranty Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-orange-400 transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-slate-200">Contact</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-orange-400" />
                  +91 98765 43210
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-orange-400" />
                  info@teru.in
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-orange-400 mt-0.5" />
                  <span>Mumbai, Maharashtra</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-sm">2024 Teru Energy. All rights reserved.</p>
            <div className="flex gap-6 text-sm text-slate-500">
              <a href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
