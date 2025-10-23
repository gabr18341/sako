'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, ChevronLeft, ChevronRight, Volume2 } from 'lucide-react';

const MediaGallery = ({ items, className = '' }) => {
  const [selectedItem, setSelectedItem] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openModal = (item, index) => {
    setSelectedItem(item);
    setCurrentIndex(index);
  };

  const closeModal = () => {
    setSelectedItem(null);
  };

  const nextItem = () => {
    const nextIndex = (currentIndex + 1) % items.length;
    setCurrentIndex(nextIndex);
    setSelectedItem(items[nextIndex]);
  };

  const prevItem = () => {
    const prevIndex = (currentIndex - 1 + items.length) % items.length;
    setCurrentIndex(prevIndex);
    setSelectedItem(items[prevIndex]);
  };

  const MediaItem = ({ item, index }) => {
    const itemVariants = {
      hidden: { opacity: 0, scale: 0.8 },
      visible: { opacity: 1, scale: 1 }
    };

    return (
      <motion.div
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        className="relative group cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
        onClick={() => openModal(item, index)}
      >
        {/* Thumbnail */}
        <div className="relative aspect-video">
          <Image
            src={item.thumbnail || item.src}
            alt={item.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
            {item.type === 'video' && (
              <div className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Play className="text-blue-600 w-6 h-6 ml-1" />
              </div>
            )}
            {item.type === 'audio' && (
              <div className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Volume2 className="text-blue-600 w-6 h-6" />
              </div>
            )}
          </div>

          {/* Type indicator */}
          <div className="absolute top-2 right-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs font-medium">
            {item.type === 'video' && 'فيديو'}
            {item.type === 'audio' && 'صوتي'}
            {item.type === 'image' && 'صورة'}
          </div>

          {/* Duration for video/audio */}
          {(item.type === 'video' || item.type === 'audio') && item.duration && (
            <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs">
              {item.duration}
            </div>
          )}
        </div>

        {/* Title */}
        <div className="p-4 bg-white">
          <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-200">
            {item.title}
          </h3>
          {item.description && (
            <p className="text-gray-600 text-sm mt-1 line-clamp-2">
              {item.description}
            </p>
          )}
        </div>
      </motion.div>
    );
  };

  return (
    <>
      <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ${className}`}>
        {items.map((item, index) => (
          <MediaItem key={index} item={item} index={index} />
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-4xl w-full max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={closeModal}
                className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors duration-200 z-10"
              >
                <X size={32} />
              </button>

              {/* Navigation buttons */}
              {items.length > 1 && (
                <>
                  <button
                    onClick={prevItem}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors duration-200 z-10"
                  >
                    <ChevronLeft size={48} />
                  </button>
                  <button
                    onClick={nextItem}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors duration-200 z-10"
                  >
                    <ChevronRight size={48} />
                  </button>
                </>
              )}

              {/* Media content */}
              <div className="bg-white rounded-lg overflow-hidden">
                {selectedItem.type === 'image' && (
                  <div className="relative aspect-video">
                    <Image
                      src={selectedItem.src}
                      alt={selectedItem.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                )}

                {selectedItem.type === 'video' && (
                  <video
                    controls
                    autoPlay
                    className="w-full aspect-video"
                    src={selectedItem.src}
                  />
                )}

                {selectedItem.type === 'audio' && (
                  <div className="p-8 text-center">
                    <div className="w-32 h-32 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Volume2 className="text-blue-600 w-16 h-16" />
                    </div>
                    <audio
                      controls
                      autoPlay
                      className="w-full max-w-md mx-auto"
                      src={selectedItem.src}
                    />
                  </div>
                )}

                {/* Media info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {selectedItem.title}
                  </h3>
                  {selectedItem.description && (
                    <p className="text-gray-600 leading-relaxed">
                      {selectedItem.description}
                    </p>
                  )}
                </div>
              </div>

              {/* Counter */}
              {items.length > 1 && (
                <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 text-white text-sm">
                  {currentIndex + 1} من {items.length}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default MediaGallery;