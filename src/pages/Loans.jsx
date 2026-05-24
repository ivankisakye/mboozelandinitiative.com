import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { HiArrowRight, HiCheckCircle } from 'react-icons/hi'
import {
  FaHandHoldingUsd,
  FaUserTie,
  FaStore,
  FaTractor,
  FaGraduationCap,
  FaHome,
  FaStar,
  FaShieldAlt,
  FaClock,
  FaFileAlt,
} from 'react-icons/fa'

const loanTypes = [
  {
    icon: <FaUserTie size={28} />,
    name: 'Personal Loan',
    amount: 'Up to UGX 5M',
    rate: '3% / month',
    duration: '3 - 12 months',
    color: 'bg-primary-50 text-primary-600',
    desc: 'Quick personal loans for emergencies, household needs or personal projects.',
  },
  {
    icon: <FaStore size={28} />,
    name: 'Business Loan',
    amount: 'Up to UGX 20M',
    rate: '2.5% / month',
    duration: '6 - 24 months',
    color: 'bg-secondary-50 text-secondary-600',
    desc: 'Grow your business with affordable financing tailored for small and medium enterprises.',
  },
  {
    icon: <FaTractor size={28} />,
    name: 'Agricultural Loan',
    amount: 'Up to UGX 10M',
    rate: '2% / month',
    duration: '6 - 18 months',
    color: 'bg-green-50 text-green-600',
    desc: 'Support your farming activities with flexible loans designed for Uganda\'s agricultural sector.',
  },
  {
    icon: <FaGraduationCap size={28} />,
    name: 'School Fees Loan',
    amount: 'Up to UGX 3M',
    rate: '2% / month',
    duration: '3 - 9 months',
    color: 'bg-amber-50 text-amber-600',
    desc: 'Ensure your children never miss school with our quick and easy school fees loans.',
  },
  {
    icon: <FaHome size={28} />,
    name: 'Land Purchase Loan',
    amount: 'Up to UGX 50M',
    rate: '2% / month',
    duration: '12 - 36 months',
    color: 'bg-blue-50 text-blue-600',
    desc: 'Finance your land purchase through our dedicated land loan facility with flexible repayment.',
  },
  {
    icon: <FaHandHoldingUsd size={28} />,
    name: 'Group Loan',
    amount: 'Up to UGX 30M',
    rate: '1.8% / month',
    duration: '6 - 24 months',
    color: 'bg-red-50 text-red-600',
    desc: 'Community and group-based loans with the lowest rates for registered savings groups.',
  },
]

const steps = [
  {
    step: '01',
    title: 'Be an Active Member',
    desc: 'You must be a registered member with an active savings account for at least 3 months.',
  },
  {
    step: '02',
    title: 'Submit Application',
    desc: 'Fill out our simple loan application form online or at our office with your basic details.',
  },
  {
    step: '03',
    title: 'Assessment',
    desc: 'Our team reviews your application, savings history and repayment capacity within 48 hours.',
  },
  {
    step: '04',
    title: 'Receive Funds',
    desc: 'Upon approval, funds are disbursed directly to your mobile money or bank account.',
  },
]

const requirements = [
  'Active Mbooze savings account (3+ months)',
  'Valid National ID or Passport',
  'Proof of income or business activity',
  'Two guarantors (fellow members)',
  'Completed loan application form',
  'Recent passport photo',
]

const faqs = [
  {
    q: 'How quickly can I get a loan?',
    a: 'Once your application is complete and approved, funds are disbursed within 24 to 48 hours directly to your mobile money or bank account.',
  },
  {
    q: 'Do I need collateral for a loan?',
    a: 'Most of our loans do not require physical collateral. Your savings history and two guarantors from our membership are sufficient for most loan types.',
  },
  {
    q: 'What happens if I miss a repayment?',
    a: 'We encourage members to communicate early if they face challenges. A small penalty applies for late payments, but we work with you to find a solution.',
  },
  {
    q: 'Can I repay my loan early?',
    a: 'Yes, early repayment is allowed and encouraged. There are no penalties for paying off your loan ahead of schedule.',
  },
  {
    q: 'How much can I borrow as a new member?',
    a: 'New members can borrow up to twice their total savings amount after 3 months of active saving. This limit increases as your savings grow.',
  },
]

function Loans() {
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
            Loan Facilities
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
          >
            Fast, Affordable{' '}
            <span className="text-primary-400">Loans</span>{' '}
            For Every Need
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-body text-base sm:text-lg text-gray-300 leading-relaxed max-w-2xl mx-auto mb-10"
          >
            Access affordable loans with low interest rates, minimal paperwork
            and fast disbursement. We are here to help you achieve your goals
            without financial stress.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-6"
          >
            {[
              { value: '98%', label: 'Approval Rate' },
              { value: '48hrs', label: 'Disbursement' },
              { value: '1.8%', label: 'Min Monthly Rate' },
              { value: 'UGX 50M', label: 'Max Loan Amount' },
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

      {/* ===================== LOAN TYPES ===================== */}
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
              Loan Products
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-secondary-800 mb-4">
              A Loan For Every Purpose
            </h2>
            <p className="font-body text-gray-500 max-w-xl mx-auto text-base leading-relaxed">
              Whatever your financial need, we have a loan product designed
              specifically for it with flexible terms and affordable rates.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {loanTypes.map((loan, i) => (
              <motion.div
                key={loan.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-3xl p-8 shadow-card hover:shadow-strong transition-all duration-300 border border-gray-100 hover:-translate-y-1"
              >
                <div className={`w-14 h-14 rounded-2xl ${loan.color} flex items-center justify-center mb-5`}>
                  {loan.icon}
                </div>
                <h3 className="font-heading text-lg font-bold text-secondary-800 mb-2">
                  {loan.name}
                </h3>
                <p className="font-body text-sm text-gray-500 leading-relaxed mb-5">
                  {loan.desc}
                </p>
                <div className="border-t border-gray-100 pt-5 flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <span className="font-body text-xs text-gray-400">Amount</span>
                    <span className="font-body text-sm font-semibold text-secondary-700">{loan.amount}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-body text-xs text-gray-400">Interest</span>
                    <span className="font-body text-sm font-semibold text-primary-600">{loan.rate}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-body text-xs text-gray-400">Duration</span>
                    <span className="font-body text-sm font-semibold text-secondary-700">{loan.duration}</span>
                  </div>
                </div>
                <Link
                  to="/contact"
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-gray-50 hover:bg-primary-50 text-secondary-700 hover:text-primary-600 font-body font-semibold text-sm px-6 py-3 rounded-full transition-all duration-200"
                >
                  Apply Now <HiArrowRight size={16} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== HOW TO APPLY ===================== */}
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
              Application Process
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-secondary-800 mb-4">
              How To Apply For A Loan
            </h2>
            <p className="font-body text-gray-500 max-w-xl mx-auto text-base leading-relaxed">
              Our loan application process is simple, fast and designed to get
              you the funds you need as quickly as possible.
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

      {/* ===================== REQUIREMENTS + IMAGE ===================== */}
      <section className="py-24 bg-white">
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
                  src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80"
                  alt="Loan application"
                  className="w-full h-96 object-cover rounded-3xl shadow-strong"
                />
                <div className="absolute -bottom-6 -right-6 bg-primary-500 text-white rounded-2xl p-5 shadow-strong">
                  <p className="font-heading text-3xl font-bold">48hrs</p>
                  <p className="font-body text-xs mt-1">Fast Loan<br />Disbursement</p>
                </div>
              </div>
            </motion.div>

            {/* Requirements */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex-1"
            >
              <span className="inline-block bg-primary-50 text-primary-600 text-xs font-body font-semibold px-4 py-2 rounded-full mb-4 tracking-wide uppercase">
                Requirements
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-secondary-800 mb-6">
                What You Need To Apply
              </h2>
              <p className="font-body text-gray-500 text-base leading-relaxed mb-8">
                We have kept our requirements simple and minimal so that more
                members can access the financial support they need quickly and
                without unnecessary barriers.
              </p>
              <div className="flex flex-col gap-4 mb-8">
                {requirements.map((req) => (
                  <div key={req} className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl">
                    <HiCheckCircle className="text-primary-500 shrink-0" size={22} />
                    <p className="font-body text-sm text-gray-600">{req}</p>
                  </div>
                ))}
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-body font-semibold px-8 py-4 rounded-full transition-all duration-200 shadow-card hover:shadow-strong hover:scale-105"
              >
                Apply For A Loan <HiArrowRight size={18} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===================== WHY OUR LOANS ===================== */}
      <section className="py-24 bg-gradient-to-r from-primary-600 to-secondary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-4">
              Why Borrow From Us?
            </h2>
            <p className="font-body text-primary-100 max-w-xl mx-auto text-base leading-relaxed">
              We offer more than just money — we offer a partnership built on
              trust, transparency and genuine care for your success.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <FaStar size={24} />, title: 'Low Interest Rates', desc: 'Some of the most competitive loan rates available in Uganda.' },
              { icon: <FaClock size={24} />, title: 'Fast Processing', desc: 'Get your funds within 24 to 48 hours of loan approval.' },
              { icon: <FaShieldAlt size={24} />, title: 'No Hidden Fees', desc: 'Fully transparent pricing with no surprises or hidden charges.' },
              { icon: <FaFileAlt size={24} />, title: 'Minimal Paperwork', desc: 'Simple documentation requirements that do not slow you down.' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-6 text-center text-white"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-4">
                  {item.icon}
                </div>
                <h3 className="font-heading text-lg font-bold mb-2">{item.title}</h3>
                <p className="font-body text-sm text-primary-100 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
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
              Loan Questions Answered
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
              Ready To Apply For A Loan?
            </h2>
            <p className="font-body text-base text-gray-300 leading-relaxed mb-10 max-w-2xl mx-auto">
              Take the first step towards achieving your financial goals today.
              Our team is ready to guide you through every step of the process.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-body font-semibold px-8 py-4 rounded-full transition-all duration-200 shadow-strong hover:scale-105"
              >
                Apply Now <HiArrowRight size={18} />
              </Link>
              <Link
                to="/savings"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-body font-semibold px-8 py-4 rounded-full transition-all duration-200"
              >
                Start Saving First
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  )
}

export default Loans