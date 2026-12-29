import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';
import SEOHead from '../components/SEO/SEOHead';
import { getSEOConfig } from '../utils/seoConfig';
import { cabanas, packages, calculatePackagePrice, formatPrice, getPackageImage } from '../data/packages';
import { useExchangeRate, formatUsdEstimate } from '../hooks/useExchangeRate';

const { FiClock, FiUsers, FiCheck, FiArrowRight, FiInfo } = FiIcons;

function Packages() {
  const [selectedGuests, setSelectedGuests] = useState(2);
  const [selectedCabana, setSelectedCabana] = useState('luxury');
  const { exchangeRate, status } = useExchangeRate();
  const navigate = useNavigate();
  const seoConfig = getSEOConfig('packages');
  const currentCabana = cabanas.find(cabana => cabana.id === selectedCabana);

  const bookingUrl = (pkg) => {
    const params = new URLSearchParams({
      package: pkg.id,
      cabana: selectedCabana,
      adults: String(selectedGuests)
    });
    return `/booking?${params.toString()}`;
  };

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
      />

      <section className="relative py-16 sm:py-20 bg-gradient-to-br from-emerald-canopy to-ocean-teal text-white">
        <div className="absolute inset-0 opacity-20" aria-hidden="true">
          <img
            src="/images/hero/mountain-breeze-galle-cabanas-tropical-garden.webp"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-4xl sm:text-5xl md:text-6xl font-playfair font-bold mb-6"
          >
            Packages & Offers
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-lg sm:text-xl md:text-2xl mb-4 max-w-3xl mx-auto"
          >
            Choose your cabana and group size. Every package shows one clear total.
          </motion.p>
          <p className="text-sm text-white/80">Prices are in Sri Lankan rupees. USD values are estimates only.</p>
        </div>
      </section>

      <section aria-labelledby="package-options-heading" className="py-10 sm:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-ivory-mist rounded-2xl p-5 sm:p-8 shadow-lg"
          >
            <div className="text-center mb-7">
              <h2 id="package-options-heading" className="text-2xl sm:text-3xl font-playfair font-bold text-night-charcoal mb-3">
                Build your stay
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">Your selection updates every package below. You can add children in the booking form.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
              <fieldset className="min-w-0">
                <legend className="text-sm font-semibold text-night-charcoal mb-3">1. Choose your cabana</legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {cabanas.map(cabana => (
                    <button
                      key={cabana.id}
                      type="button"
                      onClick={() => setSelectedCabana(cabana.id)}
                      aria-pressed={selectedCabana === cabana.id}
                      className={`min-h-12 rounded-xl border-2 px-4 py-3 text-left font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-canopy ${
                        selectedCabana === cabana.id
                          ? 'border-emerald-canopy bg-emerald-canopy text-white'
                          : 'border-gray-200 bg-white text-night-charcoal hover:border-emerald-canopy'
                      }`}
                    >
                      <span className="flex items-center justify-between gap-3">
                        {cabana.name}
                        {selectedCabana === cabana.id && <SafeIcon icon={FiCheck} className="w-5 h-5 flex-shrink-0" aria-hidden="true" />}
                      </span>
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="min-w-0">
                <legend className="text-sm font-semibold text-night-charcoal mb-3">2. Choose the number of adults</legend>
                <div className="grid grid-cols-3 gap-3" role="group" aria-label="Number of adults; adjust children later in the booking form">
                  {[2, 3, 4].map(num => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setSelectedGuests(num)}
                      aria-pressed={selectedGuests === num}
                      className={`min-h-12 rounded-xl border-2 px-3 py-3 font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-canopy ${
                        selectedGuests === num
                          ? 'border-emerald-canopy bg-emerald-canopy text-white'
                          : 'border-gray-200 bg-white text-night-charcoal hover:border-emerald-canopy'
                      }`}
                    >
                      {num} adults
                    </button>
                  ))}
                </div>
              </fieldset>
            </div>

          </motion.div>
        </div>
      </section>

      <section aria-label="Available packages" className="py-16 sm:py-20 bg-ivory-mist">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {packages.map((pkg, index) => {
              const pricing = pkg.prices[selectedCabana];
              const total = calculatePackagePrice(pkg, selectedCabana, selectedGuests);
              const usdTotal = status === 'loading' || !exchangeRate ? null : formatUsdEstimate(total, exchangeRate.rate);
              const extraGuests = Math.max(0, selectedGuests - 2);
              const packageImage = getPackageImage(pkg, selectedCabana);

              return (
                <motion.article
                  key={pkg.id}
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: Math.min(index * 0.06, 0.3), duration: 0.6 }}
                  viewport={{ once: true }}
                  className="h-full min-w-0 flex flex-col bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="h-52 sm:h-56 flex-shrink-0 overflow-hidden bg-ivory-mist">
                    <img
                      key={packageImage.src}
                      src={packageImage.src}
                      alt={packageImage.alt}
                      width="800"
                      height="500"
                      className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500 motion-reduce:transition-none motion-reduce:hover:scale-100"
                    />
                  </div>

                  <div className="flex flex-col flex-1 p-5 sm:p-6">
                    <h2 className="md:min-h-8 xl:min-h-16 flex items-start text-2xl leading-8 font-playfair font-bold text-night-charcoal mb-2">{pkg.name}</h2>
                    <p className="md:min-h-12 xl:min-h-12 text-sm leading-6 text-gray-600 mb-5">{pkg.description}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:min-h-12 mb-5 text-sm text-gray-600">
                      <p className="flex items-start gap-2">
                        <SafeIcon icon={FiClock} className="w-4 h-4 mt-0.5 text-emerald-canopy flex-shrink-0" aria-hidden="true" />
                        <span><span className="font-medium text-night-charcoal">Check-in</span><br />{pkg.checkIn}</span>
                      </p>
                      <p className="flex items-start gap-2">
                        <SafeIcon icon={FiClock} className="w-4 h-4 mt-0.5 text-emerald-canopy flex-shrink-0" aria-hidden="true" />
                        <span><span className="font-medium text-night-charcoal">Check-out</span><br />{pkg.checkOut}</span>
                      </p>
                    </div>

                    <div className="rounded-xl bg-ivory-mist border border-gray-100 p-5 mb-5 md:min-h-56">
                      <p className="text-sm text-gray-600 mb-1">{currentCabana.name} · {selectedGuests} adults</p>
                      <p className="text-3xl font-bold text-night-charcoal break-words">{formatPrice(total)}</p>
                      {usdTotal && (
                        <p className="text-lg text-gray-600 mt-1 break-words">({usdTotal})</p>
                      )}
                      <div className="mt-4 pt-3 border-t border-gray-200 text-sm text-gray-600 space-y-1">
                        <p>2 guests: {formatPrice(pricing.twoGuests)}{usdTotal ? ` (${formatUsdEstimate(pricing.twoGuests, exchangeRate.rate)})` : ''}</p>
                        <p>Each extra person: +{formatPrice(pricing.extraPerson)}{usdTotal ? ` (${formatUsdEstimate(pricing.extraPerson, exchangeRate.rate)})` : ''}</p>
                        {extraGuests > 0 && <p className="text-emerald-canopy font-medium">{extraGuests} additional {extraGuests === 1 ? 'adult' : 'adults'} included in total</p>}
                      </div>
                    </div>

                    <details className="mb-5 md:mt-auto group">
                      <summary className="min-h-11 flex items-center justify-between gap-3 cursor-pointer font-semibold text-night-charcoal list-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-canopy">
                        View package inclusions
                        <span aria-hidden="true" className="text-emerald-canopy transition-transform group-open:rotate-45 text-xl leading-none">+</span>
                      </summary>
                      <ul className="mt-3 space-y-2">
                        {pkg.inclusions.map(inclusion => (
                          <li key={inclusion} className="flex items-start gap-2 text-sm text-gray-600">
                            <SafeIcon icon={FiCheck} className="w-4 h-4 mt-0.5 text-emerald-canopy flex-shrink-0" aria-hidden="true" />
                            {inclusion}
                          </li>
                        ))}
                      </ul>
                    </details>

                    <div className="mt-auto space-y-3">
                      <button
                        type="button"
                        onClick={() => navigate(bookingUrl(pkg))}
                        className="w-full min-h-12 inline-flex items-center justify-center gap-2 px-5 py-3 bg-emerald-canopy text-white font-semibold rounded-lg hover:bg-[#0d6f4b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-canopy transition-colors"
                        aria-label={`Check availability for ${pkg.name} in ${currentCabana.name} for ${selectedGuests} adults`}
                      >
                        Check availability for {selectedGuests} adults
                        <SafeIcon icon={FiArrowRight} className="w-5 h-5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-ivory-mist rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-playfair font-bold text-night-charcoal mb-5">Good to know</h2>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start gap-3"><SafeIcon icon={FiUsers} className="w-5 h-5 mt-0.5 text-emerald-canopy flex-shrink-0" aria-hidden="true" />Listed rates include two chargeable guests. Additional-person charges vary by package and cabana.</li>
              <li className="flex items-start gap-3"><SafeIcon icon={FiCheck} className="w-5 h-5 mt-0.5 text-emerald-canopy flex-shrink-0" aria-hidden="true" />Maximum occupancy is four people per cabana. Children under five stay free when sharing a bed, subject to confirmation.</li>
              <li className="flex items-start gap-3"><SafeIcon icon={FiInfo} className="w-5 h-5 mt-0.5 text-emerald-canopy flex-shrink-0" aria-hidden="true" />USD amounts are approximate conversions for comparison. Availability, the final price, and payment are confirmed in LKR.</li>
            </ul>
            <p className="mt-6 text-sm text-gray-600 break-words">Questions? Email <a className="text-emerald-canopy underline" href="mailto:contact@mountainbreezegalle.com">contact@mountainbreezegalle.com</a>, call <a className="text-emerald-canopy underline" href="tel:+94775145131">+94 77 514 5131</a>, or <a className="text-emerald-canopy underline" href="https://wa.me/94775145131?text=Hello!%20I%20have%20a%20question%20about%20the%20packages%20at%20The%20Mountain%20Breeze%20Galle%20Cabanas." target="_blank" rel="noopener noreferrer">ask on WhatsApp</a>.</p>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

export default Packages;
