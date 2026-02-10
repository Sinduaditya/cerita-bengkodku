"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Stepper from "@/components/Stepper";
import DotGrid from "@/components/DotGrid";
import { supabase, type MenfesData } from "@/lib/supabase";

const steps = [
  { title: "Identitas", description: "Data diri" },
  { title: "Pesan & Kesan", description: "Pengalaman" },
  { title: "Cerita", description: "Ceritamu" },
];

const MIN_CERITA = 200;
const STORAGE_KEY = "menfes_form_data";
const STORAGE_STEP_KEY = "menfes_current_step";

export default function InputPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  const [formData, setFormData] = useState<Partial<MenfesData>>({
    nama_lengkap: "",
    nama_panggung: "",
    role: "DS",
    pesan_bengkod: "",
    kesan_bengkod: "",
    cerita_bengkod: "",
  });

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    const savedStep = localStorage.getItem(STORAGE_STEP_KEY);

    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        setFormData(parsedData);
      } catch (err) {
        console.error("Error parsing saved form data:", err);
      }
    }

    if (savedStep) {
      setCurrentStep(parseInt(savedStep, 10));
    }

    setIsLoaded(true);
  }, []);

  // Save to localStorage whenever formData or currentStep changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
    }
  }, [formData, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_STEP_KEY, currentStep.toString());
    }
  }, [currentStep, isLoaded]);

  const handleNext = () => {
    if (currentStep === 0) {
      if (!formData.nama_lengkap || !formData.nama_panggung || !formData.role) {
        setError("Semua field identitas wajib diisi");
        return;
      }
    }

    if (currentStep === 1) {
      if (!formData.pesan_bengkod?.trim()) {
        setError("Pesan di Bengkod wajib diisi");
        return;
      }
      if (!formData.kesan_bengkod?.trim()) {
        setError("Kesan di Bengkod wajib diisi");
        return;
      }
    }

    setError("");
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const handlePrev = () => {
    setError("");
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  const clearFormData = () => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(STORAGE_STEP_KEY);
    setFormData({
      nama_lengkap: "",
      nama_panggung: "",
      role: "DS",
      pesan_bengkod: "",
      kesan_bengkod: "",
      cerita_bengkod: "",
    });
    setCurrentStep(0);
  };

  const handleSubmit = async () => {
    if ((formData.cerita_bengkod?.length ?? 0) < MIN_CERITA) {
      setError("Cerita Bengkod minimal 200 karakter");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const { error } = await supabase
        .from("menfes_bengkod")
        .insert([formData]);

      if (error) throw error;

      // Clear localStorage after successful submit
      clearFormData();

      alert("berhasil dikirim! Terima kasih sudah berbagi cerita.");
      router.push("/");
    } catch (err) {
      console.error(err);
      setError("Gagal mengirim. Silakan coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Don't render until data is loaded from localStorage
  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-400">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-6 sm:py-8 md:py-12 px-4">
      <DotGrid />

      <div className="relative z-10 max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-4 sm:mb-6 md:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 sm:mb-3">
            Isi Cerita
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-gray-400 px-4">
            Bagikan cerita dan pengalamanmu di Bengkel Koding
          </p>
          {/* Draft indicator */}
          {(formData.nama_lengkap || formData.pesan_bengkod || formData.cerita_bengkod) && (
            <p className="text-xs text-primary-400 mt-2">
               Draft tersimpan otomatis
            </p>
          )}
        </div>

        {/* Stepper */}
        <Stepper steps={steps} currentStep={currentStep} />

        {/* Form Card */}
        <div className="bg-dark-900 rounded-xl border border-dark-700 p-4 sm:p-5 md:p-6 lg:p-8 shadow-2xl">
          {/* Error Message */}
          {error && (
            <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-xs sm:text-sm md:text-base">
              {error}
            </div>
          )}

          {/* STEP 1: Identitas */}
          {currentStep === 0 && (
            <div className="space-y-4 sm:space-y-5 md:space-y-6">
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-400 mb-2">
                  Nama Lengkap <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Budi Santoso"
                  value={formData.nama_lengkap}
                  onChange={(e) =>
                    setFormData({ ...formData, nama_lengkap: e.target.value })
                  }
                  className="w-full rounded-lg bg-dark-800 border border-dark-700 px-3 sm:px-4 py-2.5 sm:py-3 text-sm md:text-base text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-600/60 focus:border-primary-600 transition"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-400 mb-2">
                  Nama Panggung <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Budi"
                  value={formData.nama_panggung}
                  onChange={(e) =>
                    setFormData({ ...formData, nama_panggung: e.target.value })
                  }
                  className="w-full rounded-lg bg-dark-800 border border-dark-700 px-3 sm:px-4 py-2.5 sm:py-3 text-sm md:text-base text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-600/60 focus:border-primary-600 transition"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-400 mb-2">
                  Role <span className="text-red-400">*</span>
                </label>
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {["DS", "DEV"].map((role) => (
                    <button
                      key={role}
                      type="button"
                      onClick={() =>
                        setFormData({ ...formData, role: role as "DS" | "DEV" })
                      }
                      className={`py-3 sm:py-3.5 md:py-4 rounded-lg font-semibold text-sm md:text-base transition-all ${
                        formData.role === role
                          ? "bg-primary-600 text-white scale-105 shadow-lg shadow-primary-600/30"
                          : "bg-dark-800 border border-dark-600 text-gray-400 hover:border-dark-500"
                      }`}
                    >
                      {role === "DS" ? "Data Science" : "Developer"}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Pesan & Kesan */}
          {currentStep === 1 && (
            <div className="space-y-4 sm:space-y-5 md:space-y-6">
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-400 mb-2">
                  Pesan di Bengkel Koding <span className="text-red-400">*</span>
                </label>
                <textarea
                  rows={5}
                  placeholder="Apa pesan yang ingin kamu sampaikan kepada Bengkel Koding?"
                  value={formData.pesan_bengkod}
                  onChange={(e) =>
                    setFormData({ ...formData, pesan_bengkod: e.target.value })
                  }
                  className="w-full rounded-lg bg-dark-800 border border-dark-700 px-3 sm:px-4 py-2.5 sm:py-3 text-sm md:text-base text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-600/60 focus:border-primary-600 transition resize-none"
                />
                <div className="text-xs sm:text-sm text-gray-500 text-right mt-1.5">
                  {formData.pesan_bengkod?.length || 0} karakter
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-400 mb-2">
                  Kesan di Bengkel Koding <span className="text-red-400">*</span>
                </label>
                <textarea
                  rows={5}
                  placeholder="Bagaimana kesan kamu selama di Bengkel Koding?"
                  value={formData.kesan_bengkod}
                  onChange={(e) =>
                    setFormData({ ...formData, kesan_bengkod: e.target.value })
                  }
                  className="w-full rounded-lg bg-dark-800 border border-dark-700 px-3 sm:px-4 py-2.5 sm:py-3 text-sm md:text-base text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-600/60 focus:border-primary-600 transition resize-none"
                />
                <div className="text-xs sm:text-sm text-gray-500 text-right mt-1.5">
                  {formData.kesan_bengkod?.length || 0} karakter
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Cerita */}
          {currentStep === 2 && (
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-400 mb-2">
                Cerita Bengkel Koding <span className="text-red-400">*</span>
              </label>
              <textarea
                rows={8}
                placeholder="Ceritakan pengalamanmu selama di Bengkel Koding... (minimal 200 karakter)"
                value={formData.cerita_bengkod}
                onChange={(e) =>
                  setFormData({ ...formData, cerita_bengkod: e.target.value })
                }
                className="w-full rounded-lg bg-dark-800 border border-dark-700 px-3 sm:px-4 py-2.5 sm:py-3 text-sm md:text-base text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-600/60 focus:border-primary-600 transition resize-none min-h-[200px]"
              />
              <div
                className={`text-xs sm:text-sm text-right mt-1.5 ${
                  (formData.cerita_bengkod?.length ?? 0) >= MIN_CERITA
                    ? "text-green-400 font-medium"
                    : "text-gray-500"
                }`}
              >
                {formData.cerita_bengkod?.length || 0} / {MIN_CERITA}
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex flex-col-reverse sm:flex-row justify-between gap-3 mt-6 sm:mt-8">
            <div className="flex gap-2">
              <button
                onClick={handlePrev}
                disabled={currentStep === 0}
                className="flex-1 sm:flex-none px-5 md:px-6 py-2.5 md:py-3 rounded-lg border-2 border-dark-600 text-gray-300 font-medium text-sm md:text-base hover:bg-dark-800 hover:border-dark-500 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Kembali
              </button>
              
              {/* Clear Draft Button */}
              {(formData.nama_lengkap || formData.pesan_bengkod || formData.cerita_bengkod) && (
                <button
                  onClick={() => {
                    if (confirm("Hapus semua draft yang tersimpan?")) {
                      clearFormData();
                    }
                  }}
                  className="px-3 md:px-4 py-2.5 md:py-3 rounded-lg border border-red-500/50 text-red-400 font-medium text-sm md:text-base hover:bg-red-500/10 transition-all"
                  title="Hapus draft"
                >
                  Hapus Draf
                </button>
              )}
            </div>

            {currentStep < steps.length - 1 ? (
              <button
                onClick={handleNext}
                className="w-full sm:w-auto px-5 md:px-6 py-2.5 md:py-3 rounded-lg bg-primary-600 hover:bg-primary-700 text-white font-semibold text-sm md:text-base transition-all shadow-lg shadow-primary-600/30 hover:shadow-primary-600/50"
              >
                Lanjut
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="w-full sm:w-auto px-5 md:px-6 py-2.5 md:py-3 rounded-lg bg-primary-600 hover:bg-primary-700 text-white font-semibold text-sm md:text-base transition-all shadow-lg shadow-primary-600/30 hover:shadow-primary-600/50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Mengirim..." : "Kirim Cerita"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}