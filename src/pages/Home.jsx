import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  HiArrowRight,
  HiLocationMarker,
  HiPhone,
  HiMail,
  HiCheckCircle,
} from 'react-icons/hi'
import {
  FaPiggyBank,
  FaHandHoldingUsd,
  FaLandmark,
  FaUsers,
  FaShieldAlt,
  FaChartLine,
} from 'react-icons/fa'
import { FaQuoteLeft } from 'react-icons/fa'

function Home() {
  return (
    <div className="overflow-x-hidden">

      {/* ===================== HERO SECTION ===================== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-secondary-900 via-secondary-800 to-primary-800">

        {/* Background Blobs */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary-400 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary-400 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
          <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-accent rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        </div>

        {/* Grid Overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 flex flex-col lg:flex-row items-center gap-16">

          {/* Left */}
          <div className="flex-1 text-center lg:text-left">

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs font-body font-semibold px-4 py-2 rounded-full mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-primary-400 animate-pulse" />
              Trusted Land & Savings Initiative in Uganda
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
            >
              Grow Your Wealth,{' '}
              <span className="text-primary-400">Own Your Land,</span>{' '}
              Secure Your Future
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-body text-base sm:text-lg text-gray-300 leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0"
            >
              Mbooze Land Initiative empowers individuals and communities with
              smart savings plans, affordable loans, and strategic land investment
              opportunities across Uganda.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Link
                to="/savings"
                className="inline-flex items-center justify-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-body font-semibold px-8 py-4 rounded-full transition-all duration-200 shadow-strong hover:scale-105"
              >
                Start Saving Today <HiArrowRight size={18} />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white font-body font-semibold px-8 py-4 rounded-full transition-all duration-200"
              >
                Learn More
              </Link>
            </motion.div>
          </div>

          {/* Right Stats Card */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex-1 w-full max-w-md"
          >
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 shadow-strong">
              <h3 className="font-heading text-xl font-semibold text-white mb-6">
                Why Choose Us?
              </h3>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {[
                  { value: '500+', label: 'Active Members' },
                  { value: '10+', label: 'Land Projects' },
                  { value: '98%', label: 'Loan Approval' },
                  { value: '5+', label: 'Years of Trust' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white/10 rounded-2xl p-4 text-center">
                    <p className="font-heading text-3xl font-bold text-primary-400">{stat.value}</p>
                    <p className="font-body text-xs text-gray-300 mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-3">
                {[
                  'Flexible savings plans for everyone',
                  'Low interest rate loans',
                  'Prime land at affordable prices',
                  'Transparent & community driven',
                ].map((point) => (
                  <div key={point} className="flex items-center gap-2">
                    <HiCheckCircle className="text-primary-400 shrink-0" size={18} />
                    <p className="font-body text-sm text-gray-200">{point}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Wave */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
          <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" className="w-full h-12 sm:h-16" preserveAspectRatio="none">
            <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="#ffffff" />
          </svg>
        </div>
      </section>

      {/* ===================== SERVICES SECTION ===================== */}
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
              What We Offer
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-secondary-800 mb-4">
              Services Built for Your Growth
            </h2>
            <p className="font-body text-gray-500 max-w-xl mx-auto text-base leading-relaxed">
              We provide a full range of financial and land services designed to
              help every Ugandan build lasting wealth and security.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <FaPiggyBank size={32} />,
                title: 'Savings Plans',
                desc: 'Flexible personal and group savings plans with competitive interest rates tailored to your goals and income.',
                color: 'bg-primary-50 text-primary-600',
                link: '/savings',
              },
              {
                icon: <FaHandHoldingUsd size={32} />,
                title: 'Affordable Loans',
                desc: 'Quick access to personal and business loans at low interest rates with easy repayment terms.',
                color: 'bg-secondary-50 text-secondary-600',
                link: '/loans',
              },
              {
                icon: <FaLandmark size={32} />,
                title: 'Land Projects',
                desc: 'Invest in prime land across Uganda through our structured and transparent land ownership projects.',
                color: 'bg-amber-50 text-amber-600',
                link: '/land-projects',
              },
            ].map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-white rounded-3xl p-8 shadow-card hover:shadow-strong transition-all duration-300 border border-gray-100 hover:-translate-y-1"
              >
                <div className={`w-16 h-16 rounded-2xl ${service.color} flex items-center justify-center mb-6`}>
                  {service.icon}
                </div>
                <h3 className="font-heading text-xl font-bold text-secondary-800 mb-3">
                  {service.title}
                </h3>
                <p className="font-body text-sm text-gray-500 leading-relaxed mb-6">
                  {service.desc}
                </p>
                <Link
                  to={service.link}
                  className="inline-flex items-center gap-2 text-primary-500 font-body font-semibold text-sm hover:gap-3 transition-all duration-200"
                >
                  Learn More <HiArrowRight size={16} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== HOW IT WORKS ===================== */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block bg-secondary-50 text-secondary-600 text-xs font-body font-semibold px-4 py-2 rounded-full mb-4 tracking-wide uppercase">
              Simple Process
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-secondary-800 mb-4">
              How It Works
            </h2>
            <p className="font-body text-gray-500 max-w-xl mx-auto text-base leading-relaxed">
              Getting started with Mbooze Land Initiative is simple, fast and
              straightforward in just a few easy steps.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Register', desc: 'Sign up and create your member profile with us easily online or in person.' },
              { step: '02', title: 'Choose a Plan', desc: 'Pick a savings plan, loan package or land project that fits your needs and budget.' },
              { step: '03', title: 'Contribute', desc: 'Make your contributions consistently and watch your investment grow over time.' },
              { step: '04', title: 'Benefit', desc: 'Access loans, dividends, land titles and returns on your investments with us.' },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative text-center"
              >
                {/* Connector Line */}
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

      {/* ===================== STATS SECTION ===================== */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-secondary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <FaUsers size={28} />, value: '500+', label: 'Happy Members' },
              { icon: <FaLandmark size={28} />, value: '10+', label: 'Land Projects' },
              { icon: <FaHandHoldingUsd size={28} />, value: 'UGX 2B+', label: 'Loans Disbursed' },
              { icon: <FaShieldAlt size={28} />, value: '5+', label: 'Years of Trust' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center text-white"
              >
                <div className="flex justify-center mb-3 text-primary-200">
                  {stat.icon}
                </div>
                <p className="font-heading text-4xl font-bold mb-1">{stat.value}</p>
                <p className="font-body text-sm text-primary-100">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== WHY CHOOSE US ===================== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">

            {/* Left Visual */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex-1 w-full"
            >
              <div className="relative">
                <div className="bg-gradient-to-br from-primary-500 to-secondary-700 rounded-3xl p-10 text-white shadow-strong">
                  <FaChartLine size={48} className="mb-6 text-primary-200" />
                  <h3 className="font-heading text-2xl font-bold mb-4">
                    Your Financial Growth Partner
                  </h3>
                  <p className="font-body text-sm text-primary-100 leading-relaxed mb-6">
                    We are more than a savings company — we are a community of
                    people committed to helping each other grow financially and
                    own real assets.
                  </p>
                  <div className="flex flex-col gap-3">
                    {[
                      'Community-owned and managed',
                      'Regulated and fully transparent',
                      'Digital-first member experience',
                    ].map((p) => (
                      <div key={p} className="flex items-center gap-2">
                        <HiCheckCircle className="text-primary-300 shrink-0" size={18} />
                        <p className="font-body text-sm">{p}</p>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Floating badge */}
                <div className="absolute -bottom-5 -right-5 bg-accent text-white font-heading font-bold text-sm px-5 py-3 rounded-2xl shadow-strong">
                  Est. 2019 🇺🇬
                </div>
              </div>
            </motion.div>

            {/* Right Features */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex-1"
            >
              <span className="inline-block bg-primary-50 text-primary-600 text-xs font-body font-semibold px-4 py-2 rounded-full mb-4 tracking-wide uppercase">
                Why Mbooze
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-secondary-800 mb-6">
                Built on Trust, Driven by Community
              </h2>
              <p className="font-body text-gray-500 text-base leading-relaxed mb-8">
                Since our founding, Mbooze Land Initiative has been at the
                forefront of community-driven financial empowerment in Uganda.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[
                  { icon: <FaShieldAlt />, title: 'Secure & Safe', desc: 'Your savings and investments are protected at all times.' },
                  { icon: <FaChartLine />, title: 'High Returns', desc: 'Enjoy competitive returns on your savings and land investments.' },
                  { icon: <FaUsers />, title: 'Community First', desc: 'We grow together as a community, supporting every member.' },
                  { icon: <FaHandHoldingUsd />, title: 'Easy Access', desc: 'Simple loan access with minimal paperwork and fast processing.' },
                ].map((feat, i) => (
                  <motion.div
                    key={feat.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="flex items-start gap-4 p-5 rounded-2xl bg-gray-50 hover:bg-primary-50 transition-colors duration-200"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center shrink-0">
                      {feat.icon}
                    </div>
                    <div>
                      <h4 className="font-heading text-base font-bold text-secondary-800 mb-1">{feat.title}</h4>
                      <p className="font-body text-xs text-gray-500 leading-relaxed">{feat.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===================== TESTIMONIALS ===================== */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block bg-primary-50 text-primary-600 text-xs font-body font-semibold px-4 py-2 rounded-full mb-4 tracking-wide uppercase">
              Testimonials
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-secondary-800 mb-4">
              What Our Members Say
            </h2>
            <p className="font-body text-gray-500 max-w-xl mx-auto text-base">
              Thousands of Ugandans trust Mbooze Land Initiative with their
              financial future. Here is what some of them have to say.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Nakato',
                role: 'Small Business Owner, Kampala',
                text: 'Mbooze helped me save consistently and get a loan to expand my business. The process was so easy and the team was always supportive.',
                initials: 'SN',
                color: 'bg-primary-500',
              },
              {
                name: 'John Ssemakula',
                role: 'Teacher, Wakiso',
                text: 'I now own a plot of land through the Mbooze land project. I never thought it was possible on a teacher\'s salary. I am forever grateful.',
                initials: 'JS',
                color: 'bg-secondary-600',
              },
              {
                name: 'Grace Atuhaire',
                role: 'Farmer, Mbarara',
                text: 'The group savings plan brought our village together and we were all able to access affordable loans. Truly life changing for our community.',
                initials: 'GA',
                color: 'bg-accent',
              },
            ].map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-3xl p-8 shadow-card hover:shadow-strong transition-all duration-300 border border-gray-100"
              >
                <FaQuoteLeft className="text-primary-200 mb-4" size={28} />
                <p className="font-body text-sm text-gray-600 leading-relaxed mb-6 italic">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className={`w-11 h-11 rounded-full ${t.color} flex items-center justify-center text-white font-heading font-bold text-sm`}>
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-heading text-sm font-bold text-secondary-800">{t.name}</p>
                    <p className="font-body text-xs text-gray-400">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== CTA BANNER ===================== */}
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
              Ready to Start Your Journey With Us?
            </h2>
            <p className="font-body text-base text-gray-300 leading-relaxed mb-10 max-w-2xl mx-auto">
              Join hundreds of Ugandans already saving, investing and owning
              land through Mbooze Land Initiative. Your future starts today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-body font-semibold px-8 py-4 rounded-full transition-all duration-200 shadow-strong hover:scale-105"
              >
                Join Us Today <HiArrowRight size={18} />
              </Link>
              <Link
                to="/savings"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-body font-semibold px-8 py-4 rounded-full transition-all duration-200"
              >
                View Savings Plans
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  )
}

export default Home