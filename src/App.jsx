import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Bars3Icon,
  XMarkIcon,
  SunIcon,
  BoltIcon,
  WrenchScrewdriverIcon,
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon
} from '@heroicons/react/24/outline';
import './components.css';

const products = [
  { id: 1, image: '/products/WhatsApp Image 2026-03-02 at 16.35.04 (2).jpeg', title: 'Solar Panel System' },
  { id: 2, image: '/products/WhatsApp Image 2026-03-02 at 16.35.04 (3).jpeg', title: 'High Capacity Inverter' },
  { id: 3, image: '/products/WhatsApp Image 2026-03-02 at 16.35.05 (1).jpeg', title: 'Solar Batteries' },
  { id: 4, image: '/products/WhatsApp Image 2026-03-02 at 16.35.05 (2).jpeg', title: 'Residential Solar Kit' },
  { id: 5, image: '/products/WhatsApp Image 2026-03-02 at 16.35.05 (3).jpeg', title: 'Commercial Solar Arrays' },
  { id: 6, image: '/products/WhatsApp Image 2026-03-02 at 16.35.05.jpeg', title: 'Portable Solar Equipment' },
];

const works = [
  { id: 1, image: '/works/WhatsApp Image 2026-03-02 at 16.34.10 (1).jpeg', title: 'Residential Installation' },
  { id: 2, image: '/works/WhatsApp Image 2026-03-02 at 16.34.10.jpeg', title: 'Commercial Rooftop' },
  { id: 3, image: '/works/WhatsApp Image 2026-03-02 at 16.34.12.jpeg', title: 'Solar Farm Setup' },
  { id: 4, image: '/works/WhatsApp Image 2026-03-02 at 16.34.13 (1).jpeg', title: 'Battery Wall Integration' },
  { id: 5, image: '/works/WhatsApp Image 2026-03-02 at 16.34.13.jpeg', title: 'Off-grid Cabin System' },
  { id: 6, image: '/works/WhatsApp Image 2026-03-02 at 16.34.14 (1).jpeg', title: 'Industrial Solar Power' },
];

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  return (
    <>
      {/* Navigation */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <a href="#" className="logo">
            <SunIcon className="h-8 w-8 text-sky-green" style={{ color: "var(--primary-sky-green)" }} />
            Gridnex <span>Energy</span>
          </a>

          <div className="nav-links">
            <a href="#home" className="nav-link">Home</a>
            <a href="#services" className="nav-link">Services</a>
            <a href="#products" className="nav-link">Products</a>
            <a href="#works" className="nav-link">Our Works</a>
            <a href="#contact" className="btn btn-primary ml-4">Contact Us</a>
          </div>

          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <XMarkIcon className="h-6 w-6" />
            ) : (
              <Bars3Icon className="h-6 w-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white pt-24 px-4 pb-6" style={{ top: '80px', height: 'max-content', borderBottom: '1px solid #eee' }} onClick={() => setMobileMenuOpen(false)}>
          <div className="flex flex-col gap-4">
            <a href="#home" className="text-xl font-bold text-dark-teal p-2 border-b">Home</a>
            <a href="#services" className="text-xl font-bold text-dark-teal p-2 border-b">Services</a>
            <a href="#products" className="text-xl font-bold text-dark-teal p-2 border-b">Products</a>
            <a href="#works" className="text-xl font-bold text-dark-teal p-2 border-b">Our Works</a>
            <a href="#contact" className="btn btn-primary w-full mt-4">Contact Us</a>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-abstract-shape"></div>
        <div className="container" style={{ position: 'relative', height: '100%', display: 'flex', alignItems: 'center' }}>
          <motion.div
            className="hero-content"
            initial="hidden"
            animate="visible"
            variants={fadeIn}
          >
            <h1>Powering Your World With <span>Clean Energy</span></h1>
            <p>
              We sell premium solar products and provide professional installation services.
              Join the sustainable energy revolution with Gridnex Energy.
            </p>
            <div className="hero-actions">
              <a href="#products" className="btn btn-primary">Our Products</a>
              <a href="#contact" className="btn btn-secondary">Contact Us</a>
            </div>
          </motion.div>

          <div className="hero-image-wrapper">
            <div style={{ position: 'relative', width: '400px', height: '400px' }}>
              {/* Decorative image placeholder if you want a floating hero image */}
              <div style={{ position: 'absolute', top: '10%', right: '10%', width: '80%', height: '80%', borderRadius: '30%', backgroundColor: 'var(--primary-sky)', opacity: 0.1, animation: 'float 6s ease-in-out infinite' }}></div>
              <div style={{ position: 'absolute', top: '20%', right: '20%', width: '60%', height: '60%', borderRadius: '50%', backgroundColor: 'var(--primary-sky-green)', opacity: 0.2, animation: 'float 8s ease-in-out infinite reverse' }}></div>
              <img
                src="/works/WhatsApp Image 2026-03-02 at 16.34.12.jpeg"
                alt="Solar Installation"
                style={{
                  position: 'absolute',
                  top: '5%',
                  left: '5%',
                  width: '90%',
                  height: '90%',
                  objectFit: 'cover',
                  borderRadius: '24px',
                  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section-padding" style={{ backgroundColor: 'var(--bg-off-white)' }}>
        <div className="container">
          <div className="text-center mb-12">
            <span className="section-subtitle">What We Do</span>
            <h2 className="section-title">Our Services</h2>
          </div>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.div className="service-card" variants={fadeIn}>
              <div className="service-icon">
                <SunIcon className="h-8 w-8" />
              </div>
              <h3 className="service-title">Premium Solar Products</h3>
              <p className="text-gray">
                We offer a wide range of top-quality solar panels, inverters, and batteries from trusted global brands.
              </p>
            </motion.div>

            <motion.div className="service-card" variants={fadeIn}>
              <div className="service-icon">
                <WrenchScrewdriverIcon className="h-8 w-8" />
              </div>
              <h3 className="service-title">Professional Installation</h3>
              <p className="text-gray">
                Our expert technicians ensure safe, efficient, and reliable installation of your solar systems.
              </p>
            </motion.div>

            <motion.div className="service-card" variants={fadeIn}>
              <div className="service-icon">
                <BoltIcon className="h-8 w-8" />
              </div>
              <h3 className="service-title">Maintenance & Supoort</h3>
              <p className="text-gray">
                We provide ongoing maintenance and dedicated support to keep your energy flowing without interruption.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="section-padding">
        <div className="container">
          <div className="text-center mb-12">
            <span className="section-subtitle">High Quality</span>
            <h2 className="section-title">Our Products</h2>
            <p className="text-gray" style={{ maxWidth: '600px', margin: '0 auto' }}>
              Explore our range of dependable solar products designed to provide you with consistent clean energy.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <motion.div
                key={product.id}
                className="card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <div className="card-img-wrapper">
                  <img src={product.image} alt={product.title} className="card-img" />
                </div>
                <div className="card-content">
                  <h3 className="card-title">{product.title}</h3>
                  <a href="#contact" className="text-sky-green font-semibold mt-auto" style={{ color: 'var(--primary-sky-green)' }}>
                    Inquire Now &rarr;
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Works Section */}
      <section id="works" className="section-padding" style={{ backgroundColor: 'var(--bg-off-white)' }}>
        <div className="container">
          <div className="text-center mb-12">
            <span className="section-subtitle">Portfolio</span>
            <h2 className="section-title">Our Recent Projects</h2>
            <p className="text-gray" style={{ maxWidth: '600px', margin: '0 auto' }}>
              Take a look at some of the solar installations we've successfully completed for our satisfied clients.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {works.map((work) => (
              <motion.div
                key={work.id}
                className="card"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <div className="card-img-wrapper">
                  <img src={work.image} alt={work.title} className="card-img" />
                </div>
                <div className="card-content" style={{ padding: '1rem' }}>
                  <h3 className="card-title" style={{ fontSize: '1.25rem', marginBottom: 0 }}>{work.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / Contact Section */}
      <footer id="contact" className="footer">
        <div className="container">
          <div className="footer-grid">

            {/* Find Us */}
            <div>
              <a href="#" className="footer-logo">
                <SunIcon className="h-6 w-6 inline-block mr-2 text-white" style={{ verticalAlign: 'middle' }} />
                Gridnex <span className="ml-1" style={{ color: "var(--bg-white)" }}>Energy</span>
              </a>
              <p className="mb-6 text-gray-300">
                Leading provider of solar products and professional installation services. Making clean energy accessible to everyone.
              </p>

              <div className="footer-contact-item">
                <MapPinIcon className="h-6 w-6 footer-contact-icon shrink-0" />
                <div>
                  <h4 className="font-bold text-white mb-1">Our Location</h4>
                  <a
                    href="https://maps.google.com/?q=Church+road+by+court+road,+sabon+gari,+kano+state"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary-sky-green transition-colors"
                  >
                    Church road by court road,<br />Sabon Gari, Kano State
                  </a>
                </div>
              </div>

              <div className="footer-contact-item mt-4">
                <PhoneIcon className="h-6 w-6 footer-contact-icon shrink-0" />
                <div>
                  <h4 className="font-bold text-white mb-1">Call Us</h4>
                  <a href="tel:+2347064654757" className="hover:text-primary-sky-green transition-colors">
                    +234 706 465 4757
                  </a>
                </div>
              </div>

              <div className="social-links mt-6">
                <a href="https://x.com/bkhalid__?s=21" target="_blank" rel="noopener noreferrer" className="social-link" title="X (Twitter)">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865l8.875 11.633Z" />
                  </svg>
                </a>
                <a href="https://www.instagram.com/bkhalid.__?igsh=YXBhaXBoYXh5cGZ5&utm_source=qr" target="_blank" rel="noopener noreferrer" className="social-link" title="Instagram">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0h.003zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.036 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92zm-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217zm0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="footer-heading text-white">Quick Links</h3>
              <ul className="flex flex-col gap-2">
                <li><a href="#home" className="hover:text-primary-sky-green transition-colors">Home</a></li>
                <li><a href="#services" className="hover:text-primary-sky-green transition-colors">Services</a></li>
                <li><a href="#products" className="hover:text-primary-sky-green transition-colors">Our Products</a></li>
                <li><a href="#works" className="hover:text-primary-sky-green transition-colors">Recent Works</a></li>
              </ul>
            </div>

            {/* Map */}
            <div>
              <h3 className="footer-heading text-white">Map Location</h3>
              <div className="footer-map-container cursor-pointer" onClick={() => window.open('https://maps.google.com/?q=Church+road+by+court+road,+sabon+gari,+kano+state', '_blank')}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3902.6841121013755!2d8.5376789!3d12.0003009!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1055f1f274cb33e3%3A0xeab834a3eb32cbf8!2sChurch%20Rd%2C%20Sabon%20Gari%20800282%2C%20Kano!5e0!3m2!1sen!2sng!4v1709400000000!5m2!1sen!2sng"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Gridnex Energy Location Map"
                  style={{ pointerEvents: 'none' }} // Disable pointer events on iframe so the parent div click works reliably
                ></iframe>
              </div>
            </div>

          </div>

          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Gridnex Energy. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
