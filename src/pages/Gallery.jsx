import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';
import { galleryCategories, galleryImages, spaceSimilarImages } from '../data/gallery';

const { FiX, FiChevronLeft, FiChevronRight } = FiIcons;

function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentImageIndex, setCurrentImageIndex] = useState(null);

  const filteredImages = useMemo(() => {
    const images = selectedCategory === 'all'
      ? galleryImages
      : galleryImages.filter(image => image.category === selectedCategory);
    return spaceSimilarImages(images);
  }, [selectedCategory]);
  const selectedImage = currentImageIndex === null ? null : filteredImages[currentImageIndex];

  const closeLightbox = useCallback(() => setCurrentImageIndex(null), []);
  const nextImage = useCallback(() => {
    setCurrentImageIndex(index => (index + 1) % filteredImages.length);
  }, [filteredImages.length]);
  const prevImage = useCallback(() => {
    setCurrentImageIndex(index => (index === 0 ? filteredImages.length - 1 : index - 1));
  }, [filteredImages.length]);

  useEffect(() => {
    if (currentImageIndex === null) return undefined;

    const handleKeyDown = event => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        nextImage();
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        prevImage();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [currentImageIndex, closeLightbox, nextImage, prevImage]);

  const selectCategory = categoryId => {
    setSelectedCategory(categoryId);
    setCurrentImageIndex(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <section className="relative py-20 bg-gradient-to-br from-emerald-canopy to-ocean-teal text-white">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/images/hero/mountain-breeze-galle-cabanas-night.webp"
            alt="Mountain Breeze cabanas illuminated at night"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-6xl font-playfair font-bold mb-6"
          >
            Photo Gallery
          </motion.h1>
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto"
          >
            Explore our cabanas, tropical gardens, guest moments, celebrations, and the nature around Mountain Breeze.
          </motion.p>
        </div>
      </section>

      <section aria-label="Filter gallery photos" className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {galleryCategories.map(category => (
              <button
                key={category.id}
                type="button"
                onClick={() => selectCategory(category.id)}
                aria-pressed={selectedCategory === category.id}
                className={`min-h-11 px-5 py-3 rounded-full font-semibold transition-all duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-emerald-canopy to-ocean-teal text-white shadow-lg'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Mountain Breeze photos" className="py-16 sm:py-20 bg-ivory-mist">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            <AnimatePresence>
              {filteredImages.map((image, index) => (
                <motion.div
                  key={image.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <button
                    type="button"
                    className="group block w-full text-left cursor-pointer rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-canopy"
                    onClick={() => setCurrentImageIndex(index)}
                    aria-label={`Open photo: ${image.alt}`}
                  >
                    <div className="relative overflow-hidden rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300 bg-gray-200">
                      <img
                        src={image.thumbnail}
                        alt={image.alt}
                        width="500"
                        height="400"
                        className="w-full h-64 object-cover object-center group-hover:scale-105 transition-transform duration-500 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300">
                        <div className="absolute bottom-4 left-4 right-4">
                          <p className="text-white text-sm font-medium">{image.alt}</p>
                          <p className="text-white/80 text-xs mt-1">{image.credit}</p>
                        </div>
                      </div>
                    </div>
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedImage.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-6xl max-h-full flex flex-col"
              onClick={event => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo"
                autoFocus
                className="absolute top-2 right-2 z-10 min-h-11 min-w-11 inline-flex items-center justify-center text-white bg-black/60 rounded-full hover:bg-black/80"
              >
                <SafeIcon icon={FiX} className="w-7 h-7" />
              </button>

              {filteredImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevImage}
                    aria-label="Previous photo"
                    className="absolute left-2 top-1/2 -translate-y-1/2 z-10 min-h-11 min-w-11 inline-flex items-center justify-center text-white bg-black/60 rounded-full hover:bg-black/80"
                  >
                    <SafeIcon icon={FiChevronLeft} className="w-8 h-8" />
                  </button>
                  <button
                    type="button"
                    onClick={nextImage}
                    aria-label="Next photo"
                    className="absolute right-2 top-1/2 -translate-y-1/2 z-10 min-h-11 min-w-11 inline-flex items-center justify-center text-white bg-black/60 rounded-full hover:bg-black/80"
                  >
                    <SafeIcon icon={FiChevronRight} className="w-8 h-8" />
                  </button>
                </>
              )}

              <img
                key={selectedImage.src}
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="w-full min-h-0 object-contain rounded-lg"
              />
              <div className="bg-black/80 text-white p-4 rounded-b-lg">
                <p className="font-medium">{selectedImage.alt}</p>
                <p className="text-sm text-gray-300">{selectedImage.credit}</p>
                <p className="text-xs text-gray-400 mt-1">
                  {currentImageIndex + 1} of {filteredImages.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="py-20 bg-gradient-to-r from-emerald-canopy to-ocean-teal text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
            Ready to Create Your Own Memories?
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Book your stay and experience the beauty of The Mountain Breeze Galle Cabanas firsthand.
            Your perfect getaway awaits in the green hills of Galle.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/94775145131?text=Hello! I'd like to book a stay at The Mountain Breeze Galle Cabanas after seeing your beautiful gallery."
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-white text-emerald-canopy font-semibold rounded-lg hover:shadow-lg"
            >
              Book Your Stay
            </a>
            <a
              href="https://www.facebook.com/p/The-Mountain-Breeze-Galle-61574130654874/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-emerald-canopy"
            >
              Follow on Facebook
            </a>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

export default Gallery;
