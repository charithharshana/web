import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';
import SEOHead from '../components/SEO/SEOHead';
import { getSEOConfig } from '../utils/seoConfig';
import { cabanas, packages, calculatePackagePrice, formatPrice } from '../data/packages';
import { useExchangeRate, formatUsdEstimate } from '../hooks/useExchangeRate';

const { FiUser, FiPhone, FiMail, FiCalendar, FiUsers, FiCoffee, FiHeart, FiMessageSquare } = FiIcons;

function Booking() {
  const [searchParams] = useSearchParams();
  const { exchangeRate, status: exchangeRateStatus } = useExchangeRate();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    stayType: 'full-board',
    cabana: 'luxury',
    checkInDate: '',
    checkInTime: '',
    checkOutDate: '',
    checkOutTime: '',
    adults: 2,
    children: 0,
    youngChildren: 0,
    breakfast: 'english',
    addOns: [],
    petTraveling: 'no',
    specialRequests: ''
  });

  useEffect(() => {
    const packageId = searchParams.get('package');
    const cabanaId = searchParams.get('cabana');
    const adults = Number(searchParams.get('adults'));
    const next = {};

    if (packages.some(pkg => pkg.id === packageId)) next.stayType = packageId;
    if (cabanas.some(cabana => cabana.id === cabanaId)) next.cabana = cabanaId;
    if (Number.isInteger(adults) && adults >= 1 && adults <= 4) {
      next.adults = adults;
      next.children = 0;
      next.youngChildren = 0;
    }

    if (Object.keys(next).length > 0) {
      setFormData(prev => ({ ...prev, ...next }));
    }
  }, [searchParams]);

  const seoConfig = getSEOConfig('booking');

  const breakfastOptions = [
    { id: 'english', name: 'Full English/Irish' },
    { id: 'asian', name: 'Asian' },
    { id: 'halal', name: 'Halal' }
  ];

  const addOnOptions = [
    { id: 'anniversary', name: 'Anniversary/Honeymoon Decor' },
    { id: 'airport', name: 'Airport Shuttle' },
    { id: 'late-checkout', name: 'Late Check-out' }
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        addOns: checked 
          ? [...prev.addOns, value]
          : prev.addOns.filter(item => item !== value)
      }));
    } else if (name === 'adults' || name === 'children' || name === 'youngChildren') {
      setFormData(prev => {
        const next = { ...prev, [name]: Number(value) };
        const occupiedGuests = next.adults + next.children;
        next.children = Math.max(0, Math.min(next.children, 4 - next.adults));
        next.youngChildren = Math.max(0, Math.min(next.youngChildren, 4 - occupiedGuests));
        return next;
      });
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const selectedPackage = packages.find(pkg => pkg.id === formData.stayType) || packages[0];
  const packageTimes = {
    'full-board': { checkIn: '', checkOut: '' },
    'cabana-only-full-day': { checkIn: '14:00', checkOut: '10:00' },
    'cabana-only-day-out': { checkIn: '10:00', checkOut: '16:00' },
    'cabana-only-night-out': { checkIn: '17:00', checkOut: '09:00' },
    'night-out-meals': { checkIn: '17:00', checkOut: '09:00' },
    'day-out-meals': { checkIn: '10:00', checkOut: '16:00' }
  };
  const selectedTimes = packageTimes[selectedPackage.id];
  const chargeableGuests = formData.adults + formData.children;
  const pricing = selectedPackage.prices[formData.cabana];
  const totalPrice = calculatePackagePrice(selectedPackage, formData.cabana, chargeableGuests);
  const extraGuests = Math.max(0, chargeableGuests - 2);
  const usdTotal = exchangeRateStatus === 'loading'
    ? null
    : formatUsdEstimate(totalPrice, exchangeRate?.rate);

  const generateWhatsAppMessage = () => {
    const selectedCabana = cabanas.find(cabana => cabana.id === formData.cabana);
    const selectedBreakfast = breakfastOptions.find(option => option.id === formData.breakfast);

    const message = `Booking Request – The Mountain Breeze Galle Cabanas

Name: ${formData.name}
Contact: ${formData.email} / ${formData.phone}
Cabana: ${selectedCabana?.name}
Package: ${selectedPackage.name}
Check-in: ${formData.checkInDate}, ${selectedTimes.checkIn || formData.checkInTime || 'flexible time — please confirm'}${!selectedTimes.checkIn && formData.checkInTime ? ' (flexible; please confirm)' : ''}
Check-out: ${formData.checkOutDate}, ${selectedTimes.checkOut || formData.checkOutTime || 'flexible time — please confirm'}${!selectedTimes.checkOut && formData.checkOutTime ? ' (flexible; please confirm)' : ''}
Guests: ${formData.adults} adults, ${formData.children} children aged 5+, ${formData.youngChildren} children under 5 sharing a bed
Breakfast: ${selectedBreakfast?.name}
Add-ons: ${formData.addOns.length > 0 ? formData.addOns.join(', ') : 'None'}
Pet: ${formData.petTraveling === 'yes' ? 'Yes' : 'No'}
Special Requests: ${formData.specialRequests || 'None'}

Total Price: ${formatPrice(totalPrice)}${formData.youngChildren > 0 ? ` (${formData.youngChildren} child/children under 5 sharing a bed, free subject to confirmation)` : ''}

Please confirm availability, the under-5 bedding arrangement where applicable, and provide payment instructions.`;

    return encodeURIComponent(message);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const whatsappMessage = generateWhatsAppMessage();
    const whatsappUrl = `https://wa.me/94775145131?text=${whatsappMessage}`;
    window.open(whatsappUrl, '_blank');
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

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-emerald-canopy to-ocean-teal text-white">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/images/hero/mountain-breeze-galle-booking-hero.jpg"
            alt="Book your stay"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-6xl font-playfair font-bold mb-6"
          >
            Book Your Stay
          </motion.h1>
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto"
          >
            Complete your booking details and send directly to WhatsApp for instant confirmation.
          </motion.p>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-20 bg-ivory-mist">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-xl p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal Information */}
              <div>
                <h2 className="text-2xl font-playfair font-bold text-night-charcoal mb-6">
                  Personal Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                      <SafeIcon icon={FiUser} className="w-4 h-4 mr-2 text-emerald-canopy" />
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-canopy focus:border-emerald-canopy transition-colors"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                      <SafeIcon icon={FiPhone} className="w-4 h-4 mr-2 text-emerald-canopy" />
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-canopy focus:border-emerald-canopy transition-colors"
                      placeholder="+94 77 123 4567"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                      <SafeIcon icon={FiMail} className="w-4 h-4 mr-2 text-emerald-canopy" />
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-canopy focus:border-emerald-canopy transition-colors"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>
              </div>

              {/* Stay Details */}
              <div>
                <h2 className="text-2xl font-playfair font-bold text-night-charcoal mb-6">
                  Stay Details
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                      <SafeIcon icon={FiCoffee} className="w-4 h-4 mr-2 text-emerald-canopy" />
                      Package Type *
                    </label>
                    <select
                      name="stayType"
                      value={formData.stayType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-canopy focus:border-emerald-canopy transition-colors"
                    >
                      {packages.map(pkg => (
                        <option key={pkg.id} value={pkg.id}>
                          {pkg.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                      <SafeIcon icon={FiHeart} className="w-4 h-4 mr-2 text-emerald-canopy" />
                      Cabana Selection *
                    </label>
                    <select
                      name="cabana"
                      value={formData.cabana}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-canopy focus:border-emerald-canopy transition-colors"
                    >
                      {cabanas.map(cabana => (
                        <option key={cabana.id} value={cabana.id}>
                          {cabana.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Dates and Times */}
              <div>
                <h2 className="text-2xl font-playfair font-bold text-night-charcoal mb-6">
                  Check-in & Check-out
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                      <SafeIcon icon={FiCalendar} className="w-4 h-4 mr-2 text-emerald-canopy" />
                      Check-in Date *
                    </label>
                    <input
                      type="date"
                      name="checkInDate"
                      required
                      value={formData.checkInDate}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-canopy focus:border-emerald-canopy transition-colors"
                    />
                  </div>
                  <div>
                    <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                      Check-in Time
                    </label>
                    <input
                      type="time"
                      name="checkInTime"
                      value={selectedTimes.checkIn || formData.checkInTime}
                      onChange={handleInputChange}
                      disabled={Boolean(selectedTimes.checkIn)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-canopy focus:border-emerald-canopy transition-colors disabled:bg-gray-100 disabled:text-gray-600"
                    />
                  </div>
                  <div>
                    <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                      <SafeIcon icon={FiCalendar} className="w-4 h-4 mr-2 text-emerald-canopy" />
                      Check-out Date *
                    </label>
                    <input
                      type="date"
                      name="checkOutDate"
                      required
                      value={formData.checkOutDate}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-canopy focus:border-emerald-canopy transition-colors"
                    />
                  </div>
                  <div>
                    <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                      Check-out Time
                    </label>
                    <input
                      type="time"
                      name="checkOutTime"
                      value={selectedTimes.checkOut || formData.checkOutTime}
                      onChange={handleInputChange}
                      disabled={Boolean(selectedTimes.checkOut)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-canopy focus:border-emerald-canopy transition-colors disabled:bg-gray-100 disabled:text-gray-600"
                    />
                  </div>
                </div>
              </div>

              {/* Guests */}
              <div>
                <h2 className="text-2xl font-playfair font-bold text-night-charcoal mb-6">
                  Guests & Preferences
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                      <SafeIcon icon={FiUsers} className="w-4 h-4 mr-2 text-emerald-canopy" />
                      Adults (age 18+) *
                    </label>
                    <select
                      name="adults"
                      value={formData.adults}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-canopy focus:border-emerald-canopy transition-colors"
                    >
                      {[1, 2, 3, 4].map(num => (
                        <option key={num} value={num}>{num}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                      Children (ages 5–17)
                    </label>
                    <select
                      name="children"
                      value={formData.children}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-canopy focus:border-emerald-canopy transition-colors"
                    >
                      {Array.from({ length: 5 - formData.adults }, (_, index) => index).map(num => (
                        <option key={num} value={num}>{num}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="youngChildren" className="flex items-center text-sm font-medium text-gray-700 mb-2">
                      <SafeIcon icon={FiUsers} className="w-4 h-4 mr-2 text-emerald-canopy" />
                      Children under 5 (sharing a bed)
                    </label>
                    <select
                      id="youngChildren"
                      name="youngChildren"
                      value={formData.youngChildren}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-canopy focus:border-emerald-canopy transition-colors"
                    >
                      {Array.from({ length: 5 - formData.adults - formData.children }, (_, index) => index).map(num => (
                        <option key={num} value={num}>{num}</option>
                      ))}
                    </select>
                    <p className="mt-2 text-xs text-gray-500">Free; subject to confirmation. Does not affect the package supplement.</p>
                  </div>
                  <div className="md:col-span-2">
                    <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                      <SafeIcon icon={FiCoffee} className="w-4 h-4 mr-2 text-emerald-canopy" />
                      Breakfast Preference
                    </label>
                    <select
                      name="breakfast"
                      value={formData.breakfast}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-canopy focus:border-emerald-canopy transition-colors"
                    >
                      {breakfastOptions.map(option => (
                        <option key={option.id} value={option.id}>
                          {option.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Add-ons */}
              <div>
                <h2 className="text-2xl font-playfair font-bold text-night-charcoal mb-6">
                  Add-ons & Special Requests
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-3 block">
                      Add-on Services
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {addOnOptions.map(option => (
                        <label key={option.id} className="flex items-center space-x-3">
                          <input
                            type="checkbox"
                            value={option.id}
                            checked={formData.addOns.includes(option.id)}
                            onChange={handleInputChange}
                            className="w-4 h-4 text-emerald-canopy border-gray-300 rounded focus:ring-emerald-canopy"
                          />
                          <span className="text-sm text-gray-700">{option.name}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-3 block">
                      Pet Traveling
                    </label>
                    <div className="flex space-x-6">
                      <label className="flex items-center space-x-2">
                        <input
                          type="radio"
                          name="petTraveling"
                          value="yes"
                          checked={formData.petTraveling === 'yes'}
                          onChange={handleInputChange}
                          className="w-4 h-4 text-emerald-canopy border-gray-300 focus:ring-emerald-canopy"
                        />
                        <span className="text-sm text-gray-700">Yes</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input
                          type="radio"
                          name="petTraveling"
                          value="no"
                          checked={formData.petTraveling === 'no'}
                          onChange={handleInputChange}
                          className="w-4 h-4 text-emerald-canopy border-gray-300 focus:ring-emerald-canopy"
                        />
                        <span className="text-sm text-gray-700">No</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                      <SafeIcon icon={FiMessageSquare} className="w-4 h-4 mr-2 text-emerald-canopy" />
                      Special Requests
                    </label>
                    <textarea
                      name="specialRequests"
                      value={formData.specialRequests}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-canopy focus:border-emerald-canopy transition-colors"
                      placeholder="Any special arrangements, dietary requirements, or other requests..."
                    />
                  </div>
                </div>
              </div>

              {/* Price Summary */}
              <div className="bg-gradient-to-r from-emerald-canopy/10 to-ocean-teal/10 rounded-xl p-6">
                <h3 className="text-xl font-playfair font-bold text-night-charcoal mb-4">
                  Price Summary
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between gap-4">
                    <span className="min-w-0 break-words">{selectedPackage.name} — 2 guests</span>
                    <span className="font-semibold whitespace-nowrap">{formatPrice(pricing.twoGuests)}</span>
                  </div>
                  {extraGuests > 0 && (
                    <div className="flex justify-between gap-4 text-sm text-gray-600">
                      <span>Extra guests ({extraGuests} × {formatPrice(pricing.extraPerson)})</span>
                      <span className="whitespace-nowrap">+ {formatPrice(extraGuests * pricing.extraPerson)}</span>
                    </div>
                  )}
                  <div className="border-t pt-2 flex flex-col sm:flex-row sm:justify-between gap-2 sm:gap-4 text-lg font-bold text-emerald-canopy">
                    <span className="min-w-0 break-words">Total for {chargeableGuests} chargeable guests{formData.youngChildren > 0 ? ` + ${formData.youngChildren} under 5 free` : ''}</span>
                    <span className="sm:text-right whitespace-nowrap">
                      {formatPrice(totalPrice)}
                      {usdTotal && <span className="block text-sm font-normal text-gray-600">({usdTotal})</span>}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">
                    {exchangeRateStatus === 'loading'
                      ? 'Loading the USD estimate. Final confirmation and payment are in LKR.'
                      : 'USD amounts are rounded estimates. Final confirmation and payment are in LKR.'}
                  </p>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-emerald-canopy to-ocean-teal text-white font-semibold rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200 text-lg"
              >
                Send booking request
              </button>

              <p className="text-sm text-gray-600 text-center">
                This opens WhatsApp with your booking details pre-filled. Our team will confirm availability and provide payment instructions.
              </p>
            </form>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}

export default Booking;