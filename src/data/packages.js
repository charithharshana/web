export const cabanas = [
  {
    id: 'luxury',
    name: 'Luxury Cabana',
    shortName: 'Luxury'
  },
  {
    id: 'supreme-deluxe',
    name: 'Supreme Deluxe Cabana',
    shortName: 'Supreme Deluxe'
  }
];

export const packages = [
  {
    id: 'full-board',
    name: 'Full Board',
    description: 'The ultimate getaway with all meals, overnight stay, and full amenities access.',
    checkIn: '10:00 AM or 5:00 PM',
    checkOut: '9:00 AM or 4:00 PM',
    duration: 'Flexible timing',
    inclusions: [
      'Welcome drinks on arrival',
      'All meals (breakfast, lunch, dinner)',
      'Overnight accommodation',
      'Hot tub access',
      'Free Wi-Fi & amenities',
      'Daily housekeeping'
    ],
    prices: {
      luxury: { twoGuests: 28500, extraPerson: 7500 },
      'supreme-deluxe': { twoGuests: 25500, extraPerson: 6500 }
    },
    images: {
      luxury: '/images/packages/luxury-full-board.webp',
      'supreme-deluxe': '/images/packages/supreme-full-board.webp'
    },
    imageAlt: 'Exterior of the selected cabana for a full-board stay'
  },
  {
    id: 'cabana-only-full-day',
    name: 'Cabana Only — Full Day',
    description: 'Peaceful overnight stay with full access to amenities and facilities.',
    checkIn: '2:00 PM',
    checkOut: '10:00 AM',
    duration: 'Overnight',
    inclusions: [
      'Overnight accommodation',
      'Hot tub access',
      'Kitchenette facilities',
      'Free Wi-Fi',
      'Daily housekeeping',
      'Garden access'
    ],
    prices: {
      luxury: { twoGuests: 18500, extraPerson: 3500 },
      'supreme-deluxe': { twoGuests: 16500, extraPerson: 2500 }
    },
    images: {
      luxury: '/images/packages/luxury-full-day.webp',
      'supreme-deluxe': '/images/packages/supreme-full-day.webp'
    },
    imageAlt: 'Bedroom interior of the selected cabana for a full-day stay'
  },
  {
    id: 'cabana-only-day-out',
    name: 'Cabana Only — Day Out',
    description: 'Day use of facilities without meal packages.',
    checkIn: '10:00 AM',
    checkOut: '4:00 PM',
    duration: '6 hours',
    inclusions: [
      'Day use facilities',
      'Hot tub access',
      'Free Wi-Fi',
      'Garden access',
      'Basic amenities',
      'Relaxation areas'
    ],
    prices: {
      luxury: { twoGuests: 9500, extraPerson: 2000 },
      'supreme-deluxe': { twoGuests: 8500, extraPerson: 1500 }
    },
    images: {
      luxury: '/images/packages/luxury-day-out.webp',
      'supreme-deluxe': '/images/packages/supreme-day-out.webp'
    },
    imageAlt: 'Bathroom and living amenities of the selected cabana for a day-out stay'
  },
  {
    id: 'cabana-only-night-out',
    name: 'Cabana Only — Night Out',
    description: 'Comfortable overnight accommodation without meal packages.',
    checkIn: '5:00 PM',
    checkOut: '9:00 AM',
    duration: '16 hours',
    inclusions: [
      'Overnight accommodation',
      'Hot tub access',
      'Kitchenette access',
      'Free Wi-Fi',
      'Basic amenities',
      'Garden access'
    ],
    prices: {
      luxury: { twoGuests: 11500, extraPerson: 2500 },
      'supreme-deluxe': { twoGuests: 10500, extraPerson: 2000 }
    },
    images: {
      luxury: '/images/packages/luxury-night-out.webp',
      'supreme-deluxe': '/images/packages/supreme-night-out.webp'
    },
    imageAlt: 'Bedroom amenities of the selected cabana for a night-out stay'
  },
  {
    id: 'night-out-meals',
    name: 'Night Out with Meals',
    description: 'Perfect evening retreat with dinner, overnight stay, and breakfast.',
    checkIn: '5:00 PM',
    checkOut: '9:00 AM',
    duration: '16 hours',
    inclusions: [
      'Welcome drinks',
      'Dinner & breakfast',
      'Overnight accommodation',
      'Hot tub access',
      'Evening ambiance setup',
      'Free Wi-Fi'
    ],
    prices: {
      luxury: { twoGuests: 16500, extraPerson: 5500 },
      'supreme-deluxe': { twoGuests: 15500, extraPerson: 4500 }
    },
    images: {
      luxury: '/images/packages/luxury-night-meals.webp',
      'supreme-deluxe': '/images/packages/supreme-night-meals.webp'
    },
    imageAlt: 'Evening interior and amenities of the selected cabana'
  },
  {
    id: 'day-out-meals',
    name: 'Day Out with Meals',
    description: 'Relaxing day retreat with lunch, dessert, and full facility access.',
    checkIn: '10:00 AM',
    checkOut: '4:00 PM',
    duration: '6 hours',
    inclusions: [
      'Welcome drinks',
      'Lunch & dessert',
      'Hot tub access',
      'Day use amenities',
      'Free Wi-Fi',
      'Garden relaxation'
    ],
    prices: {
      luxury: { twoGuests: 13500, extraPerson: 3000 },
      'supreme-deluxe': { twoGuests: 12500, extraPerson: 2500 }
    },
    images: {
      luxury: '/images/packages/luxury-day-meals.webp',
      'supreme-deluxe': '/images/packages/supreme-day-meals.webp'
    },
    imageAlt: 'Garden seating and bathroom amenities of the selected cabana'
  }
];

export const getPackageImage = (pkg, cabanaId) => {
  const cabana = cabanas.find(item => item.id === cabanaId);
  const src = cabana && pkg.images?.[cabana.id];

  if (!cabana || !src) {
    throw new Error(`No unique package image configured for ${pkg.id} and ${cabanaId}`);
  }

  return {
    src,
    alt: `${pkg.imageAlt} — ${cabana.name}, ${pkg.name}`
  };
};

export const formatPrice = (price) => `Rs. ${price.toLocaleString('en-LK')}`;

export const calculatePackagePrice = (pkg, cabanaId, guests) => {
  const pricing = pkg.prices[cabanaId];
  return pricing.twoGuests + Math.max(0, guests - 2) * pricing.extraPerson;
};
