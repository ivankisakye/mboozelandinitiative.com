import { Link } from 'react-router-dom'
import { FaFacebookF, FaTwitter, FaInstagram, FaWhatsapp } from 'react-icons/fa'
import { HiLocationMarker, HiPhone, HiMail } from 'react-icons/hi'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Savings', path: '/savings' },
  { name: 'Loans', path: '/loans' },
  { name: 'Land Projects', path: '/land-projects' },
  { name: 'Contact', path: '/contact' },
]

const socials = [
  { icon: <FaFacebookF />, href: '#', label: 'Facebook' },
  { icon: <FaTwitter />, href: '#', label: 'Twitter' },
  { icon: <FaInstagram />, href: '#', label: 'Instagram' },
  { icon: <FaWhatsapp />, href: '#', label: 'WhatsApp' },
]

function Footer() {
  return (
    <footer className="bg-secondary-800 text-white">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand Column */}
          <div className="flex flex-col gap-4">
            <div>
              <h2 className="font-heading text-2xl font-bold text-white">
                Mbooze
              </h2>

              <p className="text-xs font-body font-semibold tracking-widest text-primary-400 uppercase">
                Land Initiative
              </p>
            </div>

            <p className="font-body text-sm text-gray-300 leading-relaxed">
              Empowering communities through smart savings, accessible loans,
              and strategic land investments for a prosperous future.
            </p>

            {/* Socials */}
            <div className="flex gap-3 mt-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full bg-secondary-700 hover:bg-primary-500 flex items-center justify-center text-sm transition-colors duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-lg font-semibold text-white mb-5">
              Quick Links
            </h3>

            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="font-body text-sm text-gray-300 hover:text-primary-400 transition-colors duration-200 flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500 inline-block" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading text-lg font-semibold text-white mb-5">
              Our Services
            </h3>

            <ul className="flex flex-col gap-3">
              {[
                'Personal Savings',
                'Group Savings',
                'Business Loans',
                'Personal Loans',
                'Land Projects',
                'Investment Plans',
              ].map((service) => (
                <li
                  key={service}
                  className="font-body text-sm text-gray-300 flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" />
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading text-lg font-semibold text-white mb-5">
              Contact Us
            </h3>

            <ul className="flex flex-col gap-4">

              <li className="flex items-start gap-3">
                <HiLocationMarker
                  className="text-primary-400 mt-0.5 shrink-0"
                  size={18}
                />

                <span className="font-body text-sm text-gray-300">
                  Kampala, Uganda
                </span>
              </li>

              <li className="flex items-center gap-3">
                <HiPhone
                  className="text-primary-400 shrink-0"
                  size={18}
                />

                <a
                  href="tel:+256700000000"
                  className="font-body text-sm text-gray-300 hover:text-primary-400 transition-colors"
                >
                  +256 700 000 000
                </a>
              </li>

              <li className="flex items-center gap-3">
                <HiMail
                  className="text-primary-400 shrink-0"
                  size={18}
                />

                <a
                  href="mailto:info@mboozelandinitiative.com"
                  className="font-body text-sm text-gray-300 hover:text-primary-400 transition-colors"
                >
                  info@mboozelandinitiative.com
                </a>
              </li>

            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-secondary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">

          <p className="font-body text-xs text-gray-400">
            © {new Date().getFullYear()} Mbooze Land Initiative.
            All rights reserved.
          </p>

          <p className="font-body text-xs text-gray-400">
            Built with ❤️ for community growth
          </p>

        </div>
      </div>

    </footer>
  )
}

export default Footer