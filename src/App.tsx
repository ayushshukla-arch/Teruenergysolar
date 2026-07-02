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
} from 'lucide-react'

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [formData, setFormData] = useState({ name: '', phone: '', email: '' })
  const [isSubmitted, setIsSubmitted] = useState(false)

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

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 sm:gap-3"
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Teru Energy
              </span>
            </motion.div>

            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-slate-600 hover:text-emerald-600 transition-colors font-medium">
                Features
              </a>
              <a href="#specs" className="text-slate-600 hover:text-emerald-600 transition-colors font-medium">
                Specifications
              </a>
              <a href="#benefits" className="text-slate-600 hover:text-emerald-600 transition-colors font-medium">
                Benefits
              </a>
              <a
                href="#prebook"
                className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-6 py-2.5 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all"
              >
                Pre-Book Now
              </a>
            </div>

            <button
              className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t shadow-lg"
            >
              <div className="px-4 py-4 space-y-3">
                <a href="#features" className="block py-2 text-slate-600 hover:text-emerald-600">
                  Features
                </a>
                <a href="#specs" className="block py-2 text-slate-600 hover:text-emerald-600">
                  Specifications
                </a>
                <a href="#benefits" className="block py-2 text-slate-600 hover:text-emerald-600">
                  Benefits
                </a>
                <a
                  href="#prebook"
                  className="block w-full text-center bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-3 rounded-full font-semibold"
                >
                  Pre-Book Now
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 sm:pt-24 pb-8 sm:pb-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-300/30 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-teal-300/20 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[calc(100vh-6rem)]">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center lg:text-left order-2 lg:order-1"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold mb-6"
              >
                <Star className="w-4 h-4" />
                New Launch 2024
              </motion.div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-slate-900 leading-tight mb-6">
                Power Your Home with{' '}
                <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
                  LFP Technology
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-slate-600 mb-8 max-w-xl mx-auto lg:mx-0">
                Experience uninterrupted power with Teru Energy's advanced Lithium Iron Phosphate
                inverter battery. 4X longer life, zero maintenance, and eco-friendly design.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
                <motion.a
                  href="#prebook"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-shadow"
                >
                  Pre-Book at Rs 99
                  <ArrowRight className="w-5 h-5" />
                </motion.a>
                <motion.a
                  href="#features"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center gap-2 bg-white text-slate-700 px-8 py-4 rounded-full font-semibold border-2 border-slate-200 hover:border-emerald-300 transition-colors"
                >
                  Learn More
                  <ChevronDown className="w-5 h-5" />
                </motion.a>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-6 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500" />
                  Free Installation
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500" />
                  5 Year Warranty
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative order-1 lg:order-2"
            >
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/20 to-teal-400/20 rounded-3xl blur-2xl" />
                <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 sm:p-12 shadow-2xl">
                  <div className="aspect-square relative">
                    {/* Battery illustration */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-48 h-64 sm:w-56 sm:h-72 bg-gradient-to-b from-slate-700 to-slate-800 rounded-2xl shadow-inner relative overflow-hidden border-4 border-slate-600">
                        {/* Battery terminals */}
                        <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-16 h-4 bg-slate-600 rounded-t-lg" />

                        {/* LED indicators */}
                        <div className="absolute top-8 left-1/2 transform -translate-x-1/2 flex gap-2">
                          {[...Array(4)].map((_, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0.3 }}
                              animate={{ opacity: [0.3, 1, 0.3] }}
                              transition={{ duration: 1.5, delay: i * 0.2, repeat: Infinity }}
                              className="w-3 h-3 bg-emerald-400 rounded-full shadow-lg shadow-emerald-400/50"
                            />
                          ))}
                        </div>

                        {/* Energy bars */}
                        <div className="absolute bottom-8 left-4 right-4 flex gap-1">
                          {[...Array(8)].map((_, i) => (
                            <motion.div
                              key={i}
                              initial={{ scaleY: 0 }}
                              animate={{ scaleY: 1 }}
                              transition={{ delay: 0.5 + i * 0.1, duration: 0.3 }}
                              className="flex-1 h-24 bg-gradient-to-t from-emerald-500 to-teal-400 rounded origin-bottom"
                            />
                          ))}
                        </div>

                        {/* Brand label */}
                        <div className="absolute bottom-2 left-0 right-0 text-center">
                          <span className="text-xs text-slate-400 font-bold tracking-wider">TERU ENERGY</span>
                        </div>
                      </div>
                    </div>

                    {/* Glowing effect */}
                    <motion.div
                      animate={{ opacity: [0.5, 0.8, 0.5], scale: [1, 1.05, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 bg-gradient-to-t from-emerald-500/10 to-transparent pointer-events-none"
                    />
                  </div>

                  {/* Floating specs */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1 }}
                    className="absolute -right-4 top-1/4 bg-white rounded-xl p-3 shadow-xl"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
                        <Timer className="w-4 h-4 text-emerald-600" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Backup</p>
                        <p className="text-sm font-bold text-slate-900">8+ Hours</p>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.2 }}
                    className="absolute -left-4 bottom-1/4 bg-white rounded-xl p-3 shadow-xl"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center">
                        <Gauge className="w-4 h-4 text-teal-600" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Capacity</p>
                        <p className="text-sm font-bold text-slate-900">200Ah</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '4X', label: 'Longer Battery Life' },
              { value: '3000+', label: 'Charge Cycles' },
              { value: '10K+', label: 'Happy Customers' },
              { value: '5 Yr', label: 'Warranty' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-slate-500 text-sm mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 sm:py-24 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Advanced LFP Technology
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Our Lithium Iron Phosphate batteries deliver unmatched safety, longevity, and performance for your home.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                icon: Shield,
                title: 'Super Safe',
                desc: 'LFP chemistry is thermally stable and chemically safe. No risk of explosion or fire even under extreme conditions.',
                color: 'emerald',
              },
              {
                icon: Battery,
                title: '4X Longer Life',
                desc: 'Over 3000 charge cycles vs 500-700 in lead-acid. Lasts 10+ years with minimal degradation.',
                color: 'teal',
              },
              {
                icon: Zap,
                title: 'Fast Charging',
                desc: 'Charges 3X faster than traditional batteries. Get full backup in just 4-5 hours.',
                color: 'cyan',
              },
              {
                icon: Leaf,
                title: 'Eco-Friendly',
                desc: 'No toxic lead or acid. 100% recyclable. Reduce your carbon footprint significantly.',
                color: 'green',
              },
              {
                icon: Wifi,
                title: 'Smart BMS',
                desc: 'AI-powered Battery Management System optimizes charging cycles and monitors health in real-time.',
                color: 'blue',
              },
              {
                icon: Sun,
                title: 'Solar Ready',
                desc: 'Seamlessly integrates with solar panels. Maximize your energy savings with clean power.',
                color: 'amber',
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg shadow-slate-100 border border-slate-100 hover:shadow-xl transition-shadow"
              >
                <div
                  className={`w-14 h-14 bg-${feature.color}-100 rounded-2xl flex items-center justify-center mb-5`}
                  style={{
                    background:
                      feature.color === 'emerald'
                        ? '#d1fae5'
                        : feature.color === 'teal'
                        ? '#ccfbf1'
                        : feature.color === 'cyan'
                        ? '#cffafe'
                        : feature.color === 'green'
                        ? '#dcfce7'
                        : feature.color === 'blue'
                        ? '#dbeafe'
                        : '#fef3c7',
                  }}
                >
                  <feature.icon
                    className={`w-7 h-7`}
                    style={{
                      color:
                        feature.color === 'emerald'
                          ? '#059669'
                          : feature.color === 'teal'
                          ? '#0d9488'
                          : feature.color === 'cyan'
                          ? '#0891b2'
                          : feature.color === 'green'
                          ? '#16a34a'
                          : feature.color === 'blue'
                          ? '#2563eb'
                          : '#d97706',
                    }}
                  />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Specifications Section */}
      <section id="specs" className="py-16 sm:py-24 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-500 rounded-full blur-3xl opacity-20" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-500 rounded-full blur-3xl opacity-20" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
                Technical Specifications
              </h2>
              <p className="text-slate-300 text-lg mb-8">
                Built with premium components and cutting-edge technology for reliable, long-lasting power backup.
              </p>

              <div className="grid gap-4">
                {[
                  { label: 'Battery Type', value: 'LiFePO4 (LFP)' },
                  { label: 'Rated Capacity', value: '200Ah / 2.4kWh' },
                  { label: 'Nominal Voltage', value: '12.8V / 25.6V' },
                  { label: 'Cycle Life', value: '3000+ @ 80% DOD' },
                  { label: 'Charging Time', value: '4-5 Hours' },
                  { label: 'Operating Temp', value: '-20C to 60C' },
                  { label: 'Dimensions', value: '450 x 400 x 200 mm' },
                  { label: 'Weight', value: '25 kg' },
                  { label: 'Warranty', value: '5 Years' },
                ].map((spec, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="flex justify-between items-center py-3 border-b border-slate-700"
                  >
                    <span className="text-slate-400">{spec.label}</span>
                    <span className="text-white font-semibold">{spec.value}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-3xl p-8 sm:p-12 border border-emerald-500/20">
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { icon: Battery, value: '100%', label: 'Depth of Discharge' },
                    { icon: Gauge, value: '98%', label: 'Round Trip Efficiency' },
                    { icon: Shield, value: 'IP65', label: 'Protection Rating' },
                    { icon: Clock, value: '24/7', label: 'Smart Monitoring' },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                      className="bg-slate-800/50 rounded-2xl p-6 text-center"
                    >
                      <item.icon className="w-8 h-8 text-emerald-400 mx-auto mb-3" />
                      <p className="text-2xl font-bold text-white mb-1">{item.value}</p>
                      <p className="text-sm text-slate-400">{item.label}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Why Choose Teru Energy?
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Join thousands of homeowners who trust Teru Energy for reliable power backup solutions.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-slate-50 to-white rounded-3xl p-8 border border-slate-100"
            >
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Cost Comparison</h3>
              <div className="space-y-4">
                {[
                  { name: 'Lead-Acid Battery', cost: 'Rs 15,000', life: '2 Years', total: 'Rs 75,000' },
                  { name: 'Tubular Battery', cost: 'Rs 20,000', life: '3 Years', total: 'Rs 65,000' },
                  {
                    name: 'Teru LFP Battery',
                    cost: 'Rs 45,000',
                    life: '10+ Years',
                    total: 'Rs 45,000',
                    highlight: true,
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className={`p-4 rounded-xl ${
                      item.highlight ? 'bg-emerald-50 border-2 border-emerald-200' : 'bg-white border border-slate-200'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className={`font-semibold ${item.highlight ? 'text-emerald-700' : 'text-slate-600'}`}>
                        {item.name}
                      </span>
                      <span className={`font-bold ${item.highlight ? 'text-emerald-600' : 'text-slate-500'}`}>
                        {item.total}
                      </span>
                    </div>
                    <div className="flex justify-between items-center mt-2 text-sm text-slate-500">
                      <span>Initial: {item.cost}</span>
                      <span>Life: {item.life}</span>
                    </div>
                  </div>
                ))}
                <p className="text-sm text-slate-500 mt-4">*10 year total cost including replacements</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-8 text-white"
            >
              <h3 className="text-2xl font-bold mb-6">Save Money, Save Planet</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl font-bold">70%</span>
                  </div>
                  <div>
                    <p className="font-semibold">Lower Total Cost</p>
                    <p className="text-emerald-100 text-sm">Save up to Rs 30,000 over 10 years vs lead-acid</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl font-bold">5X</span>
                  </div>
                  <div>
                    <p className="font-semibold">Fewer Replacements</p>
                    <p className="text-emerald-100 text-sm">One LFP = Five lead-acid batteries</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl font-bold">0</span>
                  </div>
                  <div>
                    <p className="font-semibold">Zero Maintenance</p>
                    <p className="text-emerald-100 text-sm">No water topping, no cleaning, no hassle</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Leaf className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Eco Friendly</p>
                    <p className="text-emerald-100 text-sm">100% recyclable, no toxic chemicals</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pre-Booking Section */}
      <section id="prebook" className="py-16 sm:py-24 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-300/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-300/30 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center mb-12"
          >
            <span className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Zap className="w-4 h-4" />
              Limited Time Offer
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Pre-Book at Just Rs 99
            </h2>
            <p className="text-lg text-slate-600">
              Reserve your Teru LFP Battery today with a fully refundable deposit. Get priority delivery and exclusive launch discounts.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-xl mx-auto"
          >
            <div className="bg-white rounded-3xl p-8 shadow-2xl shadow-emerald-900/10">
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="text-center py-8"
                  >
                    <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Check className="w-10 h-10 text-emerald-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">Thank You!</h3>
                    <p className="text-slate-600">We'll contact you shortly with pre-booking details.</p>
                  </motion.div>
                ) : (
                  <motion.form
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all"
                        placeholder="Enter your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all"
                        placeholder="your@email.com"
                      />
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-500/30 transition-shadow"
                    >
                      Pre-Book Now - Rs 99
                    </motion.button>

                    <p className="text-center text-sm text-slate-500">
                      Fully refundable deposit. No payment now.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-500" />
                Secure & Private
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500" />
                100% Refundable
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">Teru Energy</span>
              </div>
              <p className="text-slate-400 text-sm">
                Empowering homes with reliable, eco-friendly energy storage solutions.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Products</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li>
                  <a href="#" className="hover:text-emerald-400 transition-colors">
                    LFP Inverter Battery
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-emerald-400 transition-colors">
                    Solar Batteries
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-emerald-400 transition-colors">
                    Smart BMS
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li>
                  <a href="#" className="hover:text-emerald-400 transition-colors">
                    Installation Guide
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-emerald-400 transition-colors">
                    Warranty Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-emerald-400 transition-colors">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-3 text-slate-400 text-sm">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  +91 98765 43210
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  info@teru.in
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5" />
                  <span>Mumbai, Maharashtra, India</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-slate-400 text-sm">2024 Teru Energy. All rights reserved.</p>
            <div className="flex gap-6 text-sm text-slate-400">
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
