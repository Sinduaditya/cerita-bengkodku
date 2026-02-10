"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { MenfesData } from "@/lib/supabase";

interface CircularGalleryProps {
  items: MenfesData[];
}

export default function CircularGallery({ items }: CircularGalleryProps) {
  const [selectedItem, setSelectedItem] = useState<MenfesData | null>(null);

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-dark-800 mb-4">
          <svg
            className="w-10 h-10 text-gray-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
            />
          </svg>
        </div>
        <p className="text-gray-400 text-lg">Belum ada menfes yang dibagikan</p>
        <p className="text-gray-600 text-sm mt-2">
          Jadilah yang pertama berbagi cerita!
        </p>
      </div>
    );
  }

  return (
    <div className="relative w-full max-w-7xl mx-auto py-8 px-4">
      {/* Header */}
      <div className="text-center mb-8 md:mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
          Galeri Cerita
        </h2>
        <p className="text-gray-400 text-sm md:text-base">
          {items.length} cerita dari Bengkel Koding
        </p>
      </div>

      {/* Grid Gallery */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
        {items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => setSelectedItem(item)}
            className="group cursor-pointer"
          >
            <div
              className={`
                relative h-full bg-dark-900 rounded-xl border-2 p-5 md:p-6
                transition-all duration-300 hover:scale-105 hover:shadow-xl
                ${
                  item.role === "DS"
                    ? "border-dark-700 hover:border-primary-600 hover:shadow-primary-600/20"
                    : "border-dark-700 hover:border-secondary-600 hover:shadow-secondary-600/20"
                }
              `}
            >
              {/* Role Badge */}
              <div className="absolute top-3 right-3">
                <span
                  className={`
                    px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider
                    ${
                      item.role === "DS"
                        ? "bg-primary-600 text-white"
                        : "bg-secondary-600 text-white"
                    }
                  `}
                >
                  {item.role}
                </span>
              </div>

              {/* Avatar Circle */}
              <div
                className={`
                  w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mb-4
                  transition-all duration-300
                  ${
                    item.role === "DS"
                      ? "bg-primary-600/20 group-hover:bg-primary-600/30"
                      : "bg-secondary-600/20 group-hover:bg-secondary-600/30"
                  }
                `}
              >
                <span className="text-2xl md:text-3xl font-bold text-white">
                  {item.nama_panggung.charAt(0).toUpperCase()}
                </span>
              </div>

              {/* Name */}
              <div className="mb-4">
                <h3 className="text-lg md:text-xl font-bold text-white mb-1 truncate">
                  {item.nama_panggung}
                </h3>
                <p className="text-sm text-gray-400 truncate">
                  {item.nama_lengkap}
                </p>
              </div>

              {/* Preview */}
              <div className="space-y-2">
                {item.pesan_bengkod && (
                  <div className="flex items-start gap-2">
                    <span className="text-xs font-bold">Pesan</span>
                    <p className="text-xs text-gray-400 line-clamp-2 flex-1">
                      {item.pesan_bengkod}
                    </p>
                  </div>
                )}
                {item.cerita_bengkod && (
                  <div className="flex items-start gap-2">
                    <span className="text-xs font-bold">Cerita</span>
                    <p className="text-xs text-gray-400 line-clamp-2 flex-1">
                      {item.cerita_bengkod}
                    </p>
                  </div>
                )}
              </div>

              {/* Read More */}
              <div className="mt-4 pt-4 border-t border-dark-700">
                <span className="text-xs text-gray-500 group-hover:text-primary-400 transition-colors">
                  Klik untuk baca selengkapnya →
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal Detail */}
      <AnimatePresence>
  {selectedItem && (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setSelectedItem(null)}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40"
      />

      {/* Modal Wrapper (CENTER) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ type: 'spring', damping: 22, stiffness: 280 }}
        className="
          fixed inset-0 z-50
          flex items-center justify-center
          px-3 sm:px-4
        "
      >
        {/* Modal Box */}
        <div
          className="
            w-full max-w-3xl
            bg-dark-900 border border-dark-700 shadow-2xl
            rounded-2xl flex flex-col
            max-h-[85vh]
          "
        >
          {/* Modal Header */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4 p-3 sm:p-4 md:p-6 border-b border-dark-700">
            <div className="flex-1 min-w-0">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-1 break-words">
                {selectedItem.nama_panggung}
              </h3>
              <p className="text-xs sm:text-sm md:text-base text-gray-400 break-words">
                {selectedItem.nama_lengkap}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider
                  ${
                    selectedItem.role === 'DS'
                      ? 'bg-primary-600 text-white'
                      : 'bg-secondary-600 text-white'
                  }`}
              >
                {selectedItem.role}
              </span>

              <button
                onClick={() => setSelectedItem(null)}
                className="p-1.5 sm:p-2 rounded-lg hover:bg-dark-800 transition-colors"
              >
                <svg
                  className="w-5 h-5 text-gray-400 hover:text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Modal Body (SCROLL HERE) */}
          <div className="flex-1 overflow-y-auto p-3 sm:p-4 md:p-6">
            <div className="space-y-3 sm:space-y-4 md:space-y-6">
              {selectedItem.pesan_bengkod && (
                <section className="bg-dark-800/70 rounded-xl p-3 sm:p-4 border border-dark-700">
                  <h4 className="font-semibold text-white mb-2">Pesan</h4>
                  <p className="text-gray-300 text-xs sm:text-sm md:text-base whitespace-pre-line">
                    {selectedItem.pesan_bengkod}
                  </p>
                </section>
              )}

              {selectedItem.kesan_bengkod && (
                <section className="bg-dark-800/70 rounded-xl p-3 sm:p-4 border border-dark-700">
                  <h4 className="font-semibold text-white mb-2">Kesan</h4>
                  <p className="text-gray-300 text-xs sm:text-sm md:text-base whitespace-pre-line">
                    {selectedItem.kesan_bengkod}
                  </p>
                </section>
              )}

              {selectedItem.cerita_bengkod && (
                <section className="bg-dark-800/70 rounded-xl p-3 sm:p-4 border border-dark-700">
                  <h4 className="font-semibold text-white mb-2">Cerita</h4>
                  <p className="text-gray-300 text-xs sm:text-sm md:text-base whitespace-pre-line">
                    {selectedItem.cerita_bengkod}
                  </p>
                </section>
              )}
            </div>
          </div>

          {/* Modal Footer */}
          <div className="p-3 sm:p-4 md:p-6 border-t border-dark-700">
            <button
              onClick={() => setSelectedItem(null)}
              className="w-full sm:w-auto px-4 sm:px-6 py-2 sm:py-2.5 rounded-lg font-semibold text-xs sm:text-sm md:text-base bg-dark-800 border border-dark-600 hover:bg-dark-700 text-white transition-colors"
            >
              Tutup
            </button>
          </div>
        </div>
      </motion.div>
    </>
  )}
</AnimatePresence>

    </div>
  );
}
