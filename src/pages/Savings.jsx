import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { HiArrowRight, HiCheckCircle } from 'react-icons/hi'
import {
  FaPiggyBank,
  FaUsers,
  FaChartLine,
  FaShieldAlt,
  FaStar,
} from 'react-icons/fa'

const plans = [
  {
    name: 'Starter Saver',
    monthlyMin: 'UGX 20,000',
    interest: '8% p.a.',
    duration: '6 months',
    color: 'border-gray-200',
    badge: null,
    features: [
      'Minimum UGX 20,000/month',
      'Flexible withdrawal after 6 months',
      '8% annual interest rate',
      'Free member account',
      'Monthly statements',
    ],
  },
  {
    name: 'Growth Plan',
    monthlyMin: 'UGX 50,000',
    interest: '12% p.a.',
    duration: '12 months',
    color: 'border-primary-500',
    badge: 'Most Popular',
    features: [
      'Minimum UGX 50,000/month',
      'Withdrawal after 12 months',
      '12% annual interest rate',
      'Priority loan access',
      'Monthly statements',
      'Quarterly member dividends',
    ],
  },
  {
    name: 'Wealth Builder',
    monthlyMin: 'UGX 150,000',
    interest: '18% p.a.',
    duration: '24 months',
    color: 'border-secondary-500',
    badge: 'Best Returns',
    features: [
      'Minimum UGX 150,000/month',
      'Withdrawal after 24 months',
      '18% annual interest rate',
      'Priority loan access',
      'Land project priority access',
      'Quarterly member dividends',
      'Dedicated account manager',
    ],
  },
]

const faqs = [
  {
    q: 'How do I open a savings account?',
    a: 'Visit our office or contact us via phone or WhatsApp. We will guide you through a simple registration process that takes less than 30 minutes.',
  },
  {
    q: 'Can I withdraw my savings early?',
    a: 'Early withdrawal is possible but may attract a small penalty fee depending on your plan. We encourage members to complete their savings cycle for maximum returns.',
  },
  {
    q: 'Is my money safe with Mbooze?',
    a: 'Absolutely. Mbooze Land Initiative operates transparently with regular audits. All member funds are securely managed and accounted for at all times.',
  },
  {
    q: 'Can I upgrade my savings plan?',
    a: 'Yes, you can upgrade your plan at any time. Simply contact your account manager or visit our office and we will process the upgrade for you.',
  },
  {
    q: 'Do I earn interest on group savings?',
    a: 'Yes, group savings accounts also earn interest. The interest is shared among group members proportionally based on individual contributions.',
  },
]

function Savings() {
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
            Savings Plans
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
          >
            Save Smart,{' '}
            <span className="text-primary-400">Grow Faster</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-body text-base sm:text-lg text-gray-300 leading-relaxed max-w-2xl mx-auto"
          >
            Choose from our flexible savings plans designed to help every
            Ugandan build wealth consistently, earn competitive interest and
            unlock access to loans and land projects.
          </motion.p>
        </div>
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
          <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" className="w-full h-12 sm:h-16" preserveAspectRatio="none">
            <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="#ffffff" />
          </svg>
        </div>
      </section>

      {/* ===================== WHY SAVE WITH US ===================== */}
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
                  src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80"
                  alt="Savings and finance"
                  className="w-full h-96 object-cover rounded-3xl shadow-strong"
                />
                <div className="absolute -bottom-6 -right-6 bg-accent text-white rounded-2xl p-5 shadow-strong">
                  <p className="font-heading text-3xl font-bold">18%</p>
                  <p className="font-body text-xs mt-1">Max Annual<br />Interest Rate</p>
                </div>
              </div>
            </motion.div>

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex-1"
            >
              <span className="inline-block bg-primary-50 text-primary-600 text-xs font-body font-semibold px-4 py-2 rounded-full mb-4 tracking-wide uppercase">
                Why Save With Us
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-secondary-800 mb-6">
                Your Savings Work Harder Here
              </h2>
              <p className="font-body text-gray-500 text-base leading-relaxed mb-8">
                At Mbooze Land Initiative, we offer savings plans that go
                beyond just storing money. Your savings earn competitive
                interest, unlock loan access and give you priority on our
                land investment projects.
              </p>
              <div className="flex flex-col gap-4">
                {[
                  { icon: <FaChartLine />, title: 'Competitive Interest Rates', desc: 'Earn up to 18% per annum on your savings with our Wealth Builder plan.' },
                  { icon: <FaShieldAlt />, title: 'Fully Secure & Transparent', desc: 'Your funds are safe, regularly audited and fully accounted for at all times.' },
                  { icon: <FaUsers />, title: 'Individual & Group Plans', desc: 'Save alone or with your group, SACCO, or community for even greater returns.' },
                  { icon: <FaPiggyBank />, title: 'Unlock Loan Access', desc: 'Active savers get priority and better terms when applying for loans.' },
                ].map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-heading text-base font-bold text-secondary-800 mb-1">{item.title}</h4>
                      <p className="font-body text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===================== SAVINGS PLANS ===================== */}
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
              Choose Your Plan
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-secondary-800 mb-4">
              Savings Plans For Everyone
            </h2>
            <p className="font-body text-gray-500 max-w-xl mx-auto text-base leading-relaxed">
              Whether you are just starting out or looking to maximize your
              returns, we have a savings plan that fits your goals and budget.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative bg-white rounded-3xl p-8 shadow-card hover:shadow-strong transition-all duration-300 border-2 ${plan.color} hover:-translate-y-1`}
              >
                {/* Badge */}
                {plan.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1 bg-primary-500 text-white text-xs font-body font-bold px-4 py-1.5 rounded-full shadow-md">
                      <FaStar size={10} /> {plan.badge}
                    </span>
                  </div>
                )}

                <h3 className="font-heading text-xl font-bold text-secondary-800 mb-2">
                  {plan.name}
                </h3>
                <div className="flex items-end gap-1 mb-1">
                  <span className="font-heading text-3xl font-bold text-primary-500">{plan.interest}</span>
                </div>
                <p className="font-body text-xs text-gray-400 mb-1">Interest Rate Per Annum</p>
                <p className="font-body text-sm text-gray-500 mb-1">
                  From <span className="font-semibold text-secondary-700">{plan.monthlyMin}</span>/month
                </p>
                <p className="font-body text-sm text-gray-500 mb-6">
                  Duration: <span className="font-semibold text-secondary-700">{plan.duration}</span>
                </p>

                <div className="border-t border-gray-100 pt-6 mb-8">
                  <div className="flex flex-col gap-3">
                    {plan.features.map((feat) => (
                      <div key={feat} className="flex items-center gap-2">
                        <HiCheckCircle className="text-primary-500 shrink-0" size={18} />
                        <p className="font-body text-sm text-gray-600">{feat}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  to="/contact"
                  className={`w-full inline-flex items-center justify-center gap-2 font-body font-semibold text-sm px-6 py-3 rounded-full transition-all duration-200 ${
                    plan.badge
                      ? 'bg-primary-500 hover:bg-primary-600 text-white shadow-card hover:shadow-strong'
                      : 'bg-gray-100 hover:bg-primary-50 text-secondary-700 hover:text-primary-600'
                  }`}
                >
                  Get Started <HiArrowRight size={16} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== GROUP SAVINGS ===================== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex-1"
            >
              <span className="inline-block bg-secondary-50 text-secondary-600 text-xs font-body font-semibold px-4 py-2 rounded-full mb-4 tracking-wide uppercase">
                Group Savings
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-secondary-800 mb-6">
                Save Together, Grow Together
              </h2>
              <p className="font-body text-gray-500 text-base leading-relaxed mb-6">
                Our group savings program is perfect for communities, SACCOs,
                women groups, youth groups and families who want to pool their
                resources and achieve bigger financial goals together.
              </p>
              <p className="font-body text-gray-500 text-base leading-relaxed mb-8">
                Group members enjoy collective bargaining power, shared
                dividends and group loan facilities that make borrowing easier
                and more affordable for everyone.
              </p>
              <div className="flex flex-col gap-3 mb-8">
                {[
                  'Minimum 5 members per group',
                  'Collective loan access for all members',
                  'Shared dividends and returns',
                  'Group land project investment options',
                  'Dedicated group account manager',
                ].map((point) => (
                  <div key={point} className="flex items-center gap-3">
                    <HiCheckCircle className="text-primary-500 shrink-0" size={20} />
                    <p className="font-body text-sm text-gray-600">{point}</p>
                  </div>
                ))}
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-secondary-600 hover:bg-secondary-700 text-white font-body font-semibold px-8 py-4 rounded-full transition-all duration-200 shadow-card hover:shadow-strong hover:scale-105"
              >
                Register Your Group <HiArrowRight size={18} />
              </Link>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex-1 w-full"
            >
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80"
                  alt="Group savings community"
                  className="w-full h-96 object-cover rounded-3xl shadow-strong"
                />
                <div className="absolute -bottom-6 -left-6 bg-secondary-600 text-white rounded-2xl p-5 shadow-strong">
                  <p className="font-heading text-3xl font-bold">500+</p>
                  <p className="font-body text-xs mt-1">Active Group<br />Members</p>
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
              Frequently Asked Questions
            </h2>
            <p className="font-body text-gray-500 text-base leading-relaxed">
              Have questions about our savings plans? Here are answers to the
              most common questions from our members.
            </p>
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
              Start Saving Today
            </h2>
            <p className="font-body text-base text-gray-300 leading-relaxed mb-10 max-w-2xl mx-auto">
              It only takes a few minutes to open your savings account and
              start building the financial future you deserve. Join us today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-body font-semibold px-8 py-4 rounded-full transition-all duration-200 shadow-strong hover:scale-105"
              >
                Open an Account <HiArrowRight size={18} />
              </Link>
              <Link
                to="/loans"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-body font-semibold px-8 py-4 rounded-full transition-all duration-200"
              >
                Explore Loans
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  )
}

export default Savings