const similarityGroups = {
  'birthday-celebration-lounge': 'birthday',
  'birthday-celebration-table': 'birthday',
  'birthday-guest-lounge': 'birthday',
  'cyclists-cabana-porch': 'cyclists',
  'cyclists-cabana-front': 'cyclists',
  'cyclists-cabana-garden': 'cyclists',
  'wedding-couple-cabana': 'wedding',
  'wedding-couple-garden': 'wedding',
  'wedding-couple-portrait': 'wedding',
  'wedding-couple-veranda': 'wedding',
  'couple-cabana-arrival': 'couple-backpacks',
  'couple-cabana-path': 'couple-backpacks',
  'couple-cabana-entrance': 'couple-backpacks',
  'couple-cabana-lawn-selfie': 'couple-selfies',
  'couple-garden-selfie': 'couple-selfies',
  'friends-cabana-entrance': 'friends-dark',
  'friends-cabana-group': 'friends-dark',
  'friends-garden': 'friends-dark',
  'friends-garden-path': 'friends-dark',
  'friends-cabana-garden': 'friends-yellow',
  'friends-cabana-veranda': 'friends-yellow',
  'guest-cabana-entrance': 'guest-dark',
  'guest-cabana-veranda': 'guest-dark',
  'guest-garden-path': 'guest-dark',
  'guest-portrait-loft': 'guest-blue',
  'guest-sunlit-veranda': 'guest-blue',
  'guest-stone-path': 'guest-blue',
  'hornbill-tree': 'hornbills',
  'hornbills-branches': 'hornbills',
  'cabanas-night-blue-hour': 'property-night',
  'cabana-night-garden-lights': 'property-night',
  'cabanas-tropical-garden': 'property-day',
  'luxury-cabana-exterior': 'property-day'
};

const photo = (id, slug, alt, category, credit = 'The Mountain Breeze Galle') => ({
  id,
  src: `/images/gallery/${slug}.webp`,
  thumbnail: `/images/gallery/thumbs/${slug}.webp`,
  alt,
  category,
  credit,
  similarityGroup: similarityGroups[slug] || `photo-${id}`
});

const guestPhoto = (id, slug, alt, category = 'guest-moments') =>
  photo(id, slug, alt, category, 'Guest photo supplied for the website');

export const galleryCategories = [
  { id: 'all', name: 'All Photos' },
  { id: 'exterior', name: 'Cabanas & Gardens' },
  { id: 'cabanas', name: 'Cabana Interiors' },
  { id: 'guest-moments', name: 'Guest Moments' },
  { id: 'celebrations', name: 'Celebrations' },
  { id: 'nature', name: 'Nature & Wildlife' }
];

export const galleryImages = [
  guestPhoto(1, 'guests-group-interior', 'Group of guests gathered inside a timber cabana lounge', 'cabanas'),
  guestPhoto(2, 'guest-portrait-loft', 'Guest standing beside the staircase and loft bed', 'cabanas'),
  photo(3, 'cabanas-night-blue-hour', 'Both A-frame cabanas glowing at blue hour', 'exterior'),
  photo(4, 'cabana-night-garden-lights', 'Illuminated cabana and garden lights at night', 'exterior'),
  guestPhoto(5, 'guest-cabana-entrance', 'Guest standing at the entrance of a glass-fronted cabana'),
  guestPhoto(6, 'cyclists-cabana-porch', 'Two cyclists with their bicycles on the cabana porch'),
  guestPhoto(7, 'wedding-couple-cabana', 'Wedding couple posing inside the cabana entrance', 'celebrations'),
  guestPhoto(8, 'couple-cabana-garden', 'Couple posing outside the yellow-curtain cabana and garden'),
  guestPhoto(9, 'friends-cabana-entrance', 'Friends posing together at the cabana entrance'),
  photo(10, 'cabanas-tropical-garden', 'Both cabanas surrounded by tropical garden', 'exterior'),
  guestPhoto(11, 'couple-cabana-path', 'Couple walking together towards the cabana'),
  guestPhoto(12, 'friends-garden', 'Friends posing together in the tropical garden'),
  guestPhoto(13, 'birthday-celebration-lounge', 'Birthday balloons and decorated lounge', 'celebrations'),
  guestPhoto(14, 'birthday-celebration-table', 'Birthday celebration with drinks and a decorated table', 'celebrations'),
  photo(15, 'misty-forest-canopy', 'Mist drifting through the forest canopy around the property', 'nature'),
  guestPhoto(16, 'guest-garden-portrait', 'Guest relaxing beside the cabana in the garden'),
  photo(17, 'green-parrots-tree', 'Green parrots perched on a tree at the property', 'nature'),
  photo(18, 'hornbill-tree', 'Hornbill perched on a tree branch', 'nature'),
  guestPhoto(19, 'couple-cabana-arrival', 'Couple arriving with luggage at the cabana'),
  guestPhoto(20, 'wedding-couple-garden', 'Wedding couple posing in the garden', 'celebrations'),
  guestPhoto(21, 'guest-cabana-veranda', 'Guest standing on the sunny cabana veranda'),
  guestPhoto(22, 'cyclists-cabana-front', 'Cyclists posing with bicycles in front of the cabana'),
  guestPhoto(23, 'cyclists-cabana-garden', 'Cyclists and bicycles beside the cabana garden path'),
  photo(24, 'hornbills-branches', 'Hornbills resting among branches in the trees', 'nature'),
  guestPhoto(25, 'wedding-couple-portrait', 'Wedding couple holding a bouquet', 'celebrations'),
  guestPhoto(26, 'birthday-guest-lounge', 'Guest celebrating a birthday in the decorated lounge', 'celebrations'),
  guestPhoto(27, 'wedding-couple-veranda', 'Wedding couple on the cabana veranda', 'celebrations'),
  guestPhoto(28, 'guest-sunlit-veranda', 'Guest on the sunlit veranda beside yellow curtains'),
  guestPhoto(29, 'guest-garden-path', 'Guest standing on the stone path before the cabana'),
  guestPhoto(30, 'friends-cabana-window', 'Friends posing together inside the cabana'),
  photo(31, 'luxury-cabana-exterior', 'A-frame cabana with warm yellow curtains and garden', 'exterior'),
  guestPhoto(32, 'friends-cabana-group', 'Group of friends at the cabana entrance'),
  guestPhoto(33, 'guest-loft-bed', 'Guest sitting on the cabana loft bed', 'cabanas'),
  guestPhoto(34, 'guest-garden-walk', 'Guest walking through the tropical garden'),
  guestPhoto(35, 'guest-lounge-interior', 'Guest inside the cabana lounge beneath hanging flowers', 'cabanas'),
  guestPhoto(36, 'couple-lounge-interior', 'Couple inside the timber cabana lounge', 'cabanas'),
  guestPhoto(37, 'friends-garden-path', 'Friends standing at the top of the garden stone path'),
  guestPhoto(38, 'couple-cabana-entrance', 'Couple posing together at the cabana entrance'),
  guestPhoto(39, 'guest-stone-path', 'Guest walking along the stone path beside the cabanas'),
  guestPhoto(40, 'guest-lit-cabana', 'Guest posing outside the warmly lit A-frame cabana'),
  guestPhoto(41, 'friends-cabana-garden', 'Friends gathered outside the cabana'),
  guestPhoto(42, 'friends-cabana-veranda', 'Friends sitting together on the cabana veranda'),
  guestPhoto(43, 'couple-cabana-lawn-selfie', 'Couple taking a selfie on the lawn between the cabanas'),
  guestPhoto(44, 'couple-garden-selfie', 'Couple taking a selfie in the tropical garden')
];

// Keep burst shots and similar compositions apart in both the full gallery and filters.
export const spaceSimilarImages = (images) => {
  const groups = new Map();

  images.forEach(image => {
    if (!groups.has(image.similarityGroup)) {
      groups.set(image.similarityGroup, { items: [], firstIndex: groups.size });
    }
    groups.get(image.similarityGroup).items.push(image);
  });

  const queues = [...groups.values()];
  const ordered = [];
  let previousGroup = null;

  while (ordered.length < images.length) {
    let candidates = queues.filter(group => group.items.length > 0 && group !== previousGroup);
    if (candidates.length === 0) {
      candidates = queues.filter(group => group.items.length > 0);
    }

    const next = candidates.reduce((largest, group) => (
      group.items.length > largest.items.length ? group : largest
    ));
    ordered.push(next.items.shift());
    previousGroup = next;
  }

  return ordered;
};
