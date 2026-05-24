import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  HiArrowRight,
  HiCheckCircle,
} from 'react-icons/hi'
import {
  FaUsers,
  FaShieldAlt,
  FaChartLine,
  FaHandHoldingUsd,
  FaLandmark,
  FaHeart,
} from 'react-icons/fa'

const team = [
  {
    name: 'David Mbooze',
    role: 'Founder & CEO',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
    bio: 'Visionary leader with over 10 years experience in community finance and land development across Uganda.',
  },
  {
    name: 'Sarah Nakato',
    role: 'Head of Savings',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
    bio: 'Financial expert passionate about helping communities build wealth through disciplined savings.',
  },
  {
    name: 'James Ssemakula',
    role: 'Loans Manager',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    bio: 'Dedicated to making loans accessible and affordable for every member of our community.',
  },
  {
    name: 'Grace Atuhaire',
    role: 'Land Projects Lead',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
    bio: 'Real estate specialist with deep knowledge of Uganda\'s land market and investment opportunities.',
  },
]

const values = [
  {
    icon: <FaShieldAlt size={24} />,
    title: 'Integrity',
    desc: 'We operate with full transparency and honesty in every transaction and relationship.',
    color: 'bg-primary-50 text-primary-600',
  },
  {
    icon: <FaUsers size={24} />,
    title: 'Community',
    desc: 'We believe in the power of people coming together to achieve more than they could alone.',
    color: 'bg-secondary-50 text-secondary-600',
  },
  {
    icon: <FaChartLine size={24} />,
    title: 'Growth',
    desc: 'We are committed to continuous growth for our members and our organization.',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: <FaHandHoldingUsd size={24} />,
    title: 'Accessibility',
    desc: 'Financial services should be available to everyone regardless of income level.',
    color: 'bg-green-50 text-green-600',
  },
  {
    icon: <FaLandmark size={24} />,
    title: 'Ownership',
    desc: 'We empower every Ugandan with the opportunity to own land and real assets.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: <FaHeart size={24} />,
    title: 'Care',
    desc: 'We genuinely care about the wellbeing and financial success of every member.',
    color: 'bg-red-50 text-red-600',
  },
]

function About() {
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
            About Us
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
          >
            We Are More Than a{' '}
            <span className="text-primary-400">Savings Company</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-body text-base sm:text-lg text-gray-300 leading-relaxed max-w-2xl mx-auto"
          >
            Mbooze Land Initiative is a community-driven financial organization
            dedicated to empowering Ugandans through savings, loans and strategic
            land ownership.
          </motion.p>
        </div>
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
          <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" className="w-full h-12 sm:h-16" preserveAspectRatio="none">
            <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="#ffffff" />
          </svg>
        </div>
      </section>

      {/* ===================== STORY SECTION ===================== */}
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
                  src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=800&q=80"
                  alt="Community meeting"
                  className="w-full h-96 object-cover rounded-3xl shadow-strong"
                />
                <div className="absolute -bottom-6 -right-6 bg-primary-500 text-white rounded-2xl p-5 shadow-strong">
                  <p className="font-heading text-3xl font-bold">5+</p>
                  <p className="font-body text-xs mt-1">Years Serving<br />Uganda</p>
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
                Our Story
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-secondary-800 mb-6">
                Born From a Community Need
              </h2>
              <p className="font-body text-gray-500 text-base leading-relaxed mb-4">
                Mbooze Land Initiative was founded in 2019 with a simple but
                powerful vision — to make financial services and land ownership
                accessible to every Ugandan, regardless of their income level
                or background.
              </p>
              <p className="font-body text-gray-500 text-base leading-relaxed mb-8">
                What started as a small community savings group has grown into
                a trusted organization serving hundreds of members across Uganda,
                with land projects, loan facilities and savings plans that truly
                make a difference in people's lives.
              </p>
              <div className="flex flex-col gap-3 mb-8">
                {[
                  'Founded in 2019 in Kampala, Uganda',
                  'Serving 500+ active members nationwide',
                  'Over UGX 2 Billion in loans disbursed',
                  '10+ successful land projects completed',
                ].map((point) => (
                  <div key={point} className="flex items-center gap-3">
                    <HiCheckCircle className="text-primary-500 shrink-0" size={20} />
                    <p className="font-body text-sm text-gray-600">{point}</p>
                  </div>
                ))}
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-body font-semibold px-8 py-4 rounded-full transition-all duration-200 shadow-card hover:shadow-strong hover:scale-105"
              >
                Join Our Community <HiArrowRight size={18} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===================== MISSION VISION ===================== */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative overflow-hidden bg-gradient-to-br from-primary-500 to-primary-700 rounded-3xl p-10 text-white shadow-strong"
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full -translate-x-1/2 translate-y-1/2" />
              <div className="relative z-10">
                <span className="inline-block bg-white/20 text-white text-xs font-body font-semibold px-4 py-2 rounded-full mb-6 tracking-wide uppercase">
                  Our Mission
                </span>
                <h3 className="font-heading text-2xl sm:text-3xl font-bold mb-4">
                  Empowering Communities
                </h3>
                <p className="font-body text-primary-100 text-base leading-relaxed">
                  To provide accessible, transparent and community-driven
                  financial services that empower every Ugandan to save
                  consistently, access affordable credit and own real assets
                  that build lasting wealth for generations to come.
                </p>
              </div>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative overflow-hidden bg-gradient-to-br from-secondary-600 to-secondary-800 rounded-3xl p-10 text-white shadow-strong"
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full -translate-x-1/2 translate-y-1/2" />
              <div className="relative z-10">
                <span className="inline-block bg-white/20 text-white text-xs font-body font-semibold px-4 py-2 rounded-full mb-6 tracking-wide uppercase">
                  Our Vision
                </span>
                <h3 className="font-heading text-2xl sm:text-3xl font-bold mb-4">
                  A Prosperous Uganda
                </h3>
                <p className="font-body text-secondary-100 text-base leading-relaxed">
                  To be Uganda's most trusted community financial and land
                  initiative, where every member achieves financial independence,
                  owns land and contributes to the prosperity of their family
                  and community.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===================== VALUES ===================== */}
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
              What We Stand For
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-secondary-800 mb-4">
              Our Core Values
            </h2>
            <p className="font-body text-gray-500 max-w-xl mx-auto text-base leading-relaxed">
              These values guide everything we do at Mbooze Land Initiative —
              from how we serve our members to how we run our organization.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-3xl p-8 shadow-card hover:shadow-strong transition-all duration-300 border border-gray-100 hover:-translate-y-1"
              >
                <div className={`w-14 h-14 rounded-2xl ${value.color} flex items-center justify-center mb-5`}>
                  {value.icon}
                </div>
                <h3 className="font-heading text-lg font-bold text-secondary-800 mb-3">
                  {value.title}
                </h3>
                <p className="font-body text-sm text-gray-500 leading-relaxed">
                  {value.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== TEAM ===================== */}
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
              The People Behind It
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-secondary-800 mb-4">
              Meet Our Team
            </h2>
            <p className="font-body text-gray-500 max-w-xl mx-auto text-base leading-relaxed">
              Our dedicated team works tirelessly to ensure every member
              gets the best financial services and support they deserve.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-strong transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-56 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/60 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-lg font-bold text-secondary-800 mb-1">
                    {member.name}
                  </h3>
                  <p className="font-body text-xs text-primary-500 font-semibold mb-3 uppercase tracking-wide">
                    {member.role}
                  </p>
                  <p className="font-body text-sm text-gray-500 leading-relaxed">
                    {member.bio}
                  </p>
                </div>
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
              Become Part of Our Story
            </h2>
            <p className="font-body text-base text-gray-300 leading-relaxed mb-10 max-w-2xl mx-auto">
              Join hundreds of Ugandans already building wealth and owning land
              through Mbooze Land Initiative. Your journey to financial freedom
              starts with one step.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-body font-semibold px-8 py-4 rounded-full transition-all duration-200 shadow-strong hover:scale-105"
              >
                Get In Touch <HiArrowRight size={18} />
              </Link>
              <Link
                to="/savings"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-body font-semibold px-8 py-4 rounded-full transition-all duration-200"
              >
                View Our Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  )
}

export default About