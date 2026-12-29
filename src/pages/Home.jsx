import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import * as FaIcons from 'react-icons/fa';
import SafeIcon from '../common/SafeIcon';
import SEOHead from '../components/SEO/SEOHead';
import StructuredData, { organizationSchema, lodgingBusinessSchema, localBusinessSchema, websiteSchema } from '../components/SEO/StructuredData';
import { getSEOConfig } from '../utils/seoConfig';
import { packages, formatPrice } from '../data/packages';
import { reviews, REVIEW_SOURCES } from '../data/reviews';

const { FiStar, FiMapPin, FiWifi, FiCoffee } = FiIcons;
const { FaPaw, FaHotTub } = FaIcons;

function Home() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const heroImages = [
    {
      src: '/images/hero/mountain-breeze-galle-cabanas-tropical-garden.webp',
      alt: 'Both Mountain Breeze cabanas surrounded by tropical gardens'
    },
    {
      src: '/images/hero/mountain-breeze-galle-luxury-cabana-exterior.webp',
      alt: 'A-frame cabana with warm curtains and a tropical garden'
    },
    {
      src: '/images/hero/mountain-breeze-galle-cabanas-night.webp',
      alt: 'Mountain Breeze cabanas illuminated at blue hour'
    },
    {
      src: '/images/hero/mountain-breeze-galle-misty-forest.webp',
      alt: 'Mist among the forest canopy surrounding Mountain Breeze'
    },
    {
      src: '/images/cabanas/mountain-breeze-galle-mountain-view-cabana-cozy-interior.webp',
      alt: 'Mountain-view cabana bedroom interior'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        (prevIndex + 1) % heroImages.length
      );
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, [heroImages.length]);

  const valueProps = [
    {
      icon: FiCoffee,
      title: "Luxury Cabanas",
      description: "Air-conditioned comfort with balcony views, private bath, and kitchenette—your personal oasis in the hills."
    },
    {
      icon: FiMapPin,
      title: "Breathtaking Green Views",
      description: "Wake to mountain vistas and tropical gardens from your private balcony sanctuary."
    },
    {
      icon: FaHotTub,
      title: "Hot Tub & Garden Lounge",
      description: "Unwind beneath the trees, then soak away the day in our Jacuzzi—a blissful end to your adventure."
    },
    {
      icon: FaPaw,
      title: "Pet-Friendly Comfort",
      description: "Bring your best friend—pets are welcome in our peaceful mountain retreat!"
    }
  ];

  const popularPackageIds = ['full-board', 'cabana-only-full-day', 'night-out-meals', 'day-out-meals'];
  const popularPackages = popularPackageIds.map(id => packages.find(pkg => pkg.id === id));

  const testimonials = reviews
    .filter(review => review.text && review.source === 'google')
    .slice(0, 3)
    .map(review => ({
      text: review.text,
      author: review.author,
      rating: review.rating,
      date: review.date,
      source: REVIEW_SOURCES[review.source]
    }));

  const seoConfig = getSEOConfig('home');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <SEOHead
        title={seoConfig.title}
        description={seoConfig.description}
        keywords={seoConfig.keywords}
        canonicalUrl={seoConfig.canonicalUrl}
        ogImage={seoConfig.ogImage}
        structuredData={[organizationSchema, lodgingBusinessSchema, localBusinessSchema, websiteSchema]}
      />
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          {heroImages.map((image, index) => (
            <motion.img
              key={index}
              src={image.src}
              alt={image.alt}
              className="w-full h-full object-cover object-center absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{
                opacity: index === currentImageIndex ? 1 : 0,
                scale: index === currentImageIndex ? 1.05 : 1
              }}
              transition={{
                duration: 1.5,
                ease: "easeInOut"
              }}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30"></div>
        </div>

        {/* Image indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentImageIndex
                  ? 'bg-white scale-125'
                  : 'bg-white/50 hover:bg-white/75'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-7xl font-playfair font-bold mb-6"
          >
            Experience Tranquility
          </motion.h1>
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl md:text-2xl mb-8 font-light"
          >
            Private cabanas, hot tub, and mountain breezes—tailor your stay for day, night, or a full board escape.
          </motion.p>
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href="https://wa.me/94775145131?text=Hello! I'd like to book a stay at The Mountain Breeze Galle Cabanas."
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-gradient-to-r from-emerald-canopy to-ocean-teal text-white font-semibold rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              Book on WhatsApp
            </a>
            <Link
              to="/cabanas"
              className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-night-charcoal transition-all duration-200"
            >
              Explore Cabanas
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-night-charcoal mb-4">
              Why Choose Mountain Breeze?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover the perfect blend of luxury, nature, and authentic Sri Lankan hospitality
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {valueProps.map((prop, index) => (
              <motion.div
                key={prop.title}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                viewport={{ once: true }}
                className="text-center p-6 rounded-xl bg-gradient-to-br from-ivory-mist to-white shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-emerald-canopy to-ocean-teal rounded-full flex items-center justify-center mx-auto mb-4">
                  <SafeIcon icon={prop.icon} className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-night-charcoal mb-3">{prop.title}</h3>
                <p className="text-gray-600">{prop.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Packages */}
      <section aria-labelledby="popular-packages-heading" className="py-16 sm:py-20 bg-gradient-to-br from-emerald-canopy/10 to-ocean-teal/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-10 sm:mb-12"
          >
            <h2 id="popular-packages-heading" className="text-4xl md:text-5xl font-playfair font-bold text-night-charcoal mb-4">
              Popular Packages
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Choose from our carefully crafted experiences designed for every type of getaway
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6 items-stretch">
            {popularPackages.map((pkg, index) => (
              <motion.article
                key={pkg.name}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                viewport={{ once: true }}
                className="h-full min-w-0 bg-white rounded-2xl border border-emerald-canopy/10 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="h-full flex flex-col p-5 sm:p-6">
                  <h3 className="sm:min-h-16 flex items-start text-2xl leading-8 font-playfair font-bold text-night-charcoal mb-4">{pkg.name}</h3>

                  <div className="rounded-xl bg-ivory-mist border border-emerald-canopy/10 p-4 mb-5">
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-3">2-person rates</p>
                    <dl className="space-y-2 text-sm">
                      <div className="flex items-baseline justify-between gap-3">
                        <dt className="text-gray-600">Luxury</dt>
                        <dd className="font-bold text-emerald-canopy whitespace-nowrap">{formatPrice(pkg.prices.luxury.twoGuests)}</dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-3">
                        <dt className="text-gray-600">Supreme Deluxe</dt>
                        <dd className="font-bold text-emerald-canopy whitespace-nowrap">{formatPrice(pkg.prices['supreme-deluxe'].twoGuests)}</dd>
                      </div>
                    </dl>
                  </div>

                  <p className="text-sm leading-6 text-gray-600 mb-5">{pkg.description}</p>
                  <ul className="space-y-3 mb-6">
                    {pkg.inclusions.slice(0, 4).map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm leading-5 text-gray-600">
                        <SafeIcon icon={FiStar} className="w-4 h-4 text-ceylon-gold mt-0.5 flex-shrink-0" aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/packages"
                    className="mt-auto min-h-12 w-full inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-emerald-canopy to-ocean-teal text-white text-center font-semibold rounded-lg hover:shadow-lg transition-shadow duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-canopy"
                    aria-label={`Learn more about ${pkg.name}`}
                  >
                    Learn More
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center mb-4">
              <div className="flex space-x-1">
                {[...Array(5)].map((_, i) => (
                  <SafeIcon key={i} icon={FiStar} className="w-6 h-6 text-ceylon-gold fill-current" />
                ))}
              </div>
              <span className="ml-3 text-2xl font-bold text-night-charcoal">{REVIEW_SOURCES.google.ratingLabel}</span>
              <span className="ml-2 text-xs text-gray-500">checked {REVIEW_SOURCES.google.checkedAt}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-night-charcoal mb-4">
              Guest Reviews
            </h2>
            <p className="text-xl text-gray-600">Based on {REVIEW_SOURCES.google.reviewCount} public Google reviews</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-ivory-mist to-white p-6 rounded-xl shadow-lg"
              >
                <div className="flex space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <SafeIcon key={i} icon={FiStar} className="w-5 h-5 text-ceylon-gold fill-current" />
                  ))}
                </div>
                <blockquote className="text-gray-700 mb-4 italic line-clamp-5">“{testimonial.text}”</blockquote>
                <p className="font-semibold text-night-charcoal break-words">— {testimonial.author}</p>
                <p className="text-sm text-gray-500 mt-1">{testimonial.date} · {testimonial.source.name}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              to="/reviews"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-emerald-canopy to-ocean-teal text-white font-semibold rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              Read guest reviews
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Location CTA */}
      <section className="py-20 bg-gradient-to-r from-emerald-canopy to-ocean-teal text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
              Perfect Location in Galle
            </h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Just 10-15 minutes to Galle city & Fort. Experience the best of both worlds—peaceful mountain retreat 
              with easy access to historic attractions, beaches, and local culture.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/94775145131?text=Hello! I'd like to know more about your location and nearby attractions."
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-white text-emerald-canopy font-semibold rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                Contact Us
              </a>
              <Link
                to="/location"
                className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-emerald-canopy transition-all duration-200"
              >
                View Location
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}

export default Home;