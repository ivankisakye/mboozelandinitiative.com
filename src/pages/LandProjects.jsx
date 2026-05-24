function LandProjects() {
  return (
    <div className="text-5xl font-bold text-center mt-40">
      Land Projects Page
    </div>
  )
}

export default LandProjectsimport { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { HiArrowRight, HiCheckCircle, HiLocationMarker } from 'react-icons/hi'
import {
  FaLandmark,
  FaMapMarkedAlt,
  FaFileContract,
  FaHandshake,
  FaTree,
  FaRoad,
  FaWater,
  FaBolt,
  FaShieldAlt,
  FaChartLine,
} from 'react-icons/fa'

const projects = [
  {
    name: 'Mbooze Gardens — Phase 1',
    location: 'Wakiso District, Central Uganda',
    size: '50x100 ft plots',
    price: 'From UGX 8M',
    status: 'Available',
    statusColor: 'bg-green-100 text-green-700',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80',
    features: ['Titled land', 'Electricity access', 'Murram road', 'Near schools & hospital'],
  },
  {
    name: 'Mbooze Highland Estate',
    location: 'Mukono District, Central Uganda',
    size: '50x100 ft plots',
    price: 'From UGX 12M',
    status: 'Selling Fast',
    statusColor: 'bg-amber-100 text-amber-700',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
    features: ['Titled land', 'Tarmac road access', 'Water & electricity', 'Gated community'],
  },
  {
    name: 'Mbooze Green Valley',
    location: 'Jinja District, Eastern Uganda',
    size: '100x100 ft plots',
    price: 'From UGX 15M',
    status: 'Coming Soon',
    statusColor: 'bg-blue-100 text-blue-700',
    image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=800&q=80',
    features: ['Titled land', 'Near Nile River', 'Tarmac road', 'Stunning views'],
  },
]

const amenities = [
  { icon: <FaRoad size={22} />, label: 'Road Access' },
  { icon: <FaWater size={22} />, label: 'Water Supply' },
  { icon: <FaBolt size={22} />, label: 'Electricity' },
  { icon: <FaTree size={22} />, label: 'Green Spaces' },
  { icon: <FaFileContract size={22} />, label: 'Land Titles' },
  { icon: <FaShieldAlt size={22} />, label: 'Security' },
]

const steps = [
  {
    step: '01',
    title: 'Choose a Project',
    desc: 'Browse our available land projects and select the location and plot size that suits your needs and budget.',
  },
  {
    step: '02',
    title: 'Site Visit',
    desc: 'Schedule a free site visit with our team to physically view the land and ask any questions you may have.',
  },
  {
    step: '03',
    title: 'Reserve Your Plot',
    desc: 'Pay a reservation fee to secure your preferred plot while we process your purchase agreement.',
  },
  {
    step: '04',
    title: 'Own Your Land',
    desc: 'Complete your payment in full or via installments and receive your official land title deed.',
  },
]

const faqs = [
  {
    q: 'Are all the plots titled?',
    a: 'Yes, all land sold through Mbooze Land Initiative comes with a clean individual freehold title deed registered in your name at the Ministry of Lands.',
  },
  {
    q: 'Can I pay in installments?',
    a: 'Absolutely. We offer flexible installment payment plans of up to 24 months. A reservation fee secures your plot while you complete your payments.',
  },
  {
    q: 'Can I use my savings to buy land?',
    a: 'Yes. Active Mbooze savers get priority access to land projects and can use their savings balance plus a land purchase loan to complete their purchase.',
  },
  {
    q: 'Do you help with construction?',
    a: 'While we focus on land sales, we have a network of trusted builders and architects we can refer you to once you own your plot.',
  },
  {
    q: 'Can I resell my plot in the future?',
    a: 'Yes, once you own the title deed, the land is entirely yours to use, develop or sell at any time. We also assist members who wish to resell.',
  },
]

function LandProjects() {
  return (
    <div className="overflow-x-hidden">

      {/* ===================== HERO ===================== */}
      <section className="relative bg-gradient-to-br from-secondary-900 via-secondary-800 to-primary-800 py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary-400 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary-400 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        </div>
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block bg-white/10 border border-white/20 text-white text-xs font-body font-semibold px-4 py-2 rounded-full mb-6 tracking-wide uppercase"
          >
            Land Projects
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
          >
            Own Prime Land{' '}
            <span className="text-primary-400">Across Uganda</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-body text-base sm:text-lg text-gray-300 leading-relaxed max-w-2xl mx-auto mb-10"
          >
            Invest in titled, affordable land through our carefully selected
            and developed land projects. Flexible payment plans available for
            all Mbooze members.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-6"
          >
            {[
              { value: '10+', label: 'Land Projects' },
              { value: '500+', label: 'Plots Sold' },
              { value: '100%', label: 'Titled Land' },
              { value: '24mo', label: 'Payment Plans' },
            ].map((stat) => (
              <div key={stat.label} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-6 py-4 text-center">
                <p className="font-heading text-2xl font-bold text-primary-400">{stat.value}</p>
                <p className="font-body text-xs text-gray-300 mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
          <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" className="w-full h-12 sm:h-16" preserveAspectRatio="none">
            <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="#ffffff" />
          </svg>
        </div>
      </section>

      {/* ===================== PROJECTS ===================== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block bg-primary-50 text-primary-600 text-xs font-body font-semibold px-4 py-2 rounded-full mb-4 tracking-wide uppercase">
              Available Projects
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-secondary-800 mb-4">
              Our Current Land Projects
            </h2>
            <p className="font-body text-gray-500 max-w-xl mx-auto text-base leading-relaxed">
              Each project is carefully selected for location, infrastructure
              and investment potential to give you the best value for your money.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <motion.div
                key={project.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-strong transition-all duration-300 border border-gray-100 hover:-translate-y-1"
              >
                {/* Image */}
                <div className="relative">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-52 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/50 to-transparent" />
                  <div className="absolute top-4 right-4">
                    <span className={`font-body text-xs font-bold px-3 py-1.5 rounded-full ${project.statusColor}`}>
                      {project.status}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-white">
                    <HiLocationMarker size={16} className="text-primary-400" />
                    <span className="font-body text-xs">{project.location}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-heading text-lg font-bold text-secondary-800 mb-1">
                    {project.name}
                  </h3>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-body text-sm text-gray-500">{project.size}</span>
                    <span className="font-heading text-lg font-bold text-primary-500">{project.price}</span>
                  </div>
                  <div className="flex flex-col gap-2 mb-6">
                    {project.features.map((feat) => (
                      <div key={feat} className="flex items-center gap-2">
                        <HiCheckCircle className="text-primary-500 shrink-0" size={16} />
                        <p className="font-body text-sm text-gray-500">{feat}</p>
                      </div>
                    ))}
                  </div>
                  <Link
                    to="/contact"
                    className="w-full inline-flex items-center justify-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-body font-semibold text-sm px-6 py-3 rounded-full transition-all duration-200 shadow-card"
                  >
                    Inquire Now <HiArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== AMENITIES ===================== */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex-1 w-full"
            >
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1448630360428-65456885c650?w=800&q=80"
                  alt="Land development"
                  className="w-full h-96 object-cover rounded-3xl shadow-strong"
                />
                <div className="absolute -bottom-6 -right-6 bg-secondary-600 text-white rounded-2xl p-5 shadow-strong">
                  <p className="font-heading text-3xl font-bold">100%</p>
                  <p className="font-body text-xs mt-1">Titled &<br />Secured Land</p>
                </div>
              </div>
            </motion.div>

            {/* Amenities */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex-1"
            >
              <span className="inline-block bg-primary-50 text-primary-600 text-xs font-body font-semibold px-4 py-2 rounded-full mb-4 tracking-wide uppercase">
                What's Included
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-secondary-800 mb-6">
                Every Plot Comes Fully Equipped
              </h2>
              <p className="font-body text-gray-500 text-base leading-relaxed mb-8">
                We don't just sell land — we develop communities. Every
                Mbooze land project comes with essential infrastructure
                already in place so you can build with confidence.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
                {amenities.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="flex flex-col items-center gap-2 p-4 bg-white rounded-2xl shadow-card border border-gray-100 text-center"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center">
                      {item.icon}
                    </div>
                    <p className="font-body text-sm font-semibold text-secondary-700">{item.label}</p>
                  </motion.div>
                ))}
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-body font-semibold px-8 py-4 rounded-full transition-all duration-200 shadow-card hover:shadow-strong hover:scale-105"
              >
                Book a Site Visit <HiArrowRight size={18} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===================== HOW TO BUY ===================== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block bg-secondary-50 text-secondary-600 text-xs font-body font-semibold px-4 py-2 rounded-full mb-4 tracking-wide uppercase">
              Buying Process
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-secondary-800 mb-4">
              How To Own Your Plot
            </h2>
            <p className="font-body text-gray-500 max-w-xl mx-auto text-base leading-relaxed">
              Owning land through Mbooze Land Initiative is a simple,
              transparent and fully guided process from start to finish.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative text-center"
              >
                {i < 3 && (
                  <div className="hidden lg:block absolute top-10 left-[60%] w-full h-0.5 bg-gradient-to-r from-primary-300 to-transparent z-0" />
                )}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-500 to-secondary-600 flex items-center justify-center text-white font-heading text-2xl font-bold shadow-strong mb-5">
                    {item.step}
                  </div>
                  <h3 className="font-heading text-lg font-bold text-secondary-800 mb-2">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm text-gray-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== WHY INVEST ===================== */}
      <section className="py-24 bg-gradient-to-r from-primary-600 to-secondary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex-1 text-white"
            >
              <span className="inline-block bg-white/20 text-white text-xs font-body font-semibold px-4 py-2 rounded-full mb-4 tracking-wide uppercase">
                Why Invest In Land
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-6">
                Land Is The Best Investment You Can Make
              </h2>
              <p className="font-body text-primary-100 text-base leading-relaxed mb-8">
                In Uganda, land values have consistently appreciated by 15 to
                30% annually in developing areas. Owning land is one of the
                most reliable ways to grow and preserve your wealth for future
                generations.
              </p>
              <div className="flex flex-col gap-4">
                {[
                  'Land values appreciate consistently over time',
                  'Tangible asset you can see and touch',
                  'Can be used as collateral for larger loans',
                  'Build your dream home or rental income property',
                  'Leave a lasting legacy for your children',
                ].map((point) => (
                  <div key={point} className="flex items-center gap-3">
                    <HiCheckCircle className="text-primary-200 shrink-0" size={20} />
                    <p className="font-body text-sm text-primary-100">{point}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex-1 w-full"
            >
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80"
                  alt="Land investment"
                  className="w-full h-96 object-cover rounded-3xl shadow-strong"
                />
                <div className="absolute -bottom-6 -left-6 bg-accent text-white rounded-2xl p-5 shadow-strong">
                  <p className="font-heading text-3xl font-bold">30%</p>
                  <p className="font-body text-xs mt-1">Annual Land<br />Appreciation</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===================== FAQ ===================== */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block bg-primary-50 text-primary-600 text-xs font-body font-semibold px-4 py-2 rounded-full mb-4 tracking-wide uppercase">
              FAQs
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-secondary-800 mb-4">
              Land Project Questions Answered
            </h2>
          </motion.div>
          <div className="flex flex-col gap-4">
            {faqs.map((faq, i) => (
              <motion.div
                key={faq.q}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-card border border-gray-100"
              >
                <h4 className="font-heading text-base font-bold text-secondary-800 mb-3 flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary-500 text-white text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  {faq.q}
                </h4>
                <p className="font-body text-sm text-gray-500 leading-relaxed pl-9">
                  {faq.a}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== CTA ===================== */}
      <section className="py-20 bg-gradient-to-br from-secondary-800 to-primary-700 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-80 h-80 bg-white rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-white rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Ready To Own Your Land?
            </h2>
            <p className="font-body text-base text-gray-300 leading-relaxed mb-10 max-w-2xl mx-auto">
              Take the first step towards land ownership today. Contact us to
              schedule a free site visit or speak with our land team about
              available plots and payment options.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-body font-semibold px-8 py-4 rounded-full transition-all duration-200 shadow-strong hover:scale-105"
              >
                Book a Site Visit <HiArrowRight size={18} />
              </Link>
              <Link
                to="/savings"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-body font-semibold px-8 py-4 rounded-full transition-all duration-200"
              >
                Start Saving For Land
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  )
}

export default LandProjects