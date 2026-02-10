"use client";

import { useState, useEffect } from "react";
import CircularGallery from "@/components/CircularGallery";
import PasswordGate from "@/components/PasswordGate";
import DotGrid from "@/components/DotGrid";
import { supabase, type MenfesData } from "@/lib/supabase";

export default function GalleryPage() {
  const [menfesData, setMenfesData] = useState<MenfesData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    if (isAuthorized) {
      fetchMenfes();
    }
  }, [isAuthorized]);

  const fetchMenfes = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from("menfes_bengkod")
        .select(
          `
          id,
          nama_lengkap,
          nama_panggung,
          role,
          pesan_bengkod,
          kesan_bengkod,
          cerita_bengkod,
          created_at
        `,
        )
        .order("created_at", { ascending: false });

      if (error) throw error;
      setMenfesData(data ?? []);
    } catch (err) {
      console.error("Error fetching menfes:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PasswordGate onSuccess={() => setIsAuthorized(true)}>
      <div className="min-h-screen py-12 px-4">
        <DotGrid />

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-primary-600 rounded-2xl mb-6">
              <svg
                className="w-7 h-7 text-white"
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

            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Galeri Cerita
            </h1>
            <p className="text-gray-400 text-base md:text-lg">
              Cerita inspiratif dari anggota Bengkel Koding
            </p>
          </div>

          {/* Content */}
          {isLoading ? (
            <div className="text-center py-24">
              <div className="mx-auto w-14 h-14 border-4 border-dark-700 border-t-primary-600 rounded-full animate-spin mb-4" />
              <p className="text-gray-400">Memuat Cerita...</p>
            </div>
          ) : menfesData.length === 0 ? (
            <div className="text-center py-24 text-gray-500">
              Belum ada Cerita yang masuk.
            </div>
          ) : (
            <CircularGallery items={menfesData} />
          )}
        </div>
      </div>
    </PasswordGate>
  );
}
