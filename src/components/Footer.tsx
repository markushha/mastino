"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const WHATSAPP_URL = "https://wa.me/77073274488";
const TWOGIS_URL =
  "https://2gis.kz/almaty/geo/70000001021373745/76.973705,43.261193";
const INSTAGRAM_URL =
  "https://www.instagram.com/mastino.vet?utm_source=qr&igsh=Mzg3dWNsa2lwaXkx";

export default function Footer() {
  return (
    <>
      {/* Contacts section */}
      <section id="contacts" className="py-24 sm:py-32 bg-white">
        <div className="max-w-6xl mx-auto px-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-ruby font-semibold text-sm tracking-wider uppercase">
              Контакты
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal mt-3">
              Как нас найти
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Info card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-cream rounded-3xl p-8 sm:p-10"
            >
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-charcoal text-lg mb-2">
                    Режим работы
                  </h3>
                  <p className="text-muted flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    Круглосуточно, 24/7, без выходных
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-charcoal text-lg mb-2">
                    Телефон
                  </h3>
                  <a
                    href="tel:+77073274488"
                    className="text-ruby font-semibold text-xl hover:underline"
                  >
                    +7 (707) 327-44-88
                  </a>
                </div>

                <div>
                  <h3 className="font-bold text-charcoal text-lg mb-2">
                    Город
                  </h3>
                  <p className="text-muted">Алматы, Казахстан</p>
                </div>

                {/* Social links */}
                <div className="flex gap-3 pt-4">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl bg-[#25D366] text-white flex items-center justify-center hover:scale-110 transition-transform duration-300"
                    aria-label="WhatsApp"
                  >
                    <svg
                      className="w-6 h-6"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </a>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 text-white flex items-center justify-center hover:scale-110 transition-transform duration-300"
                    aria-label="Instagram"
                  >
                    <svg
                      className="w-6 h-6"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>
                  <a
                    href={TWOGIS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl bg-[#2BAF2B] text-white flex items-center justify-center hover:scale-110 transition-transform duration-300 font-bold text-xs"
                    aria-label="2GIS"
                  >
                    2GIS
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Map embed */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl overflow-hidden h-[400px] md:h-full min-h-[350px] bg-gray-100"
            >
              <iframe
                src="https://widgets.2gis.com/widget?type=firmsonmap&options=%7B%22pos%22%3A%7B%22lat%22%3A43.261193%2C%22lon%22%3A76.973705%2C%22zoom%22%3A16%7D%2C%22opt%22%3A%7B%22city%22%3A%22almaty%22%7D%2C%22org%22%3A%2270000001021373745%22%7D"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                title="Мастино на карте 2GIS"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-charcoal text-white/60 py-10">
        <div className="max-w-6xl mx-auto px-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-2">
            <div className="relative h-8 w-8 overflow-hidden rounded-xl shrink-0">
              <Image
                src="/logo.png"
                alt="Мастино"
                fill
                sizes="32px"
                className="object-contain"
              />
            </div>
            <span className="text-white/80 font-semibold sr-only sm:not-sr-only">Мастино</span>
          </a>
          <p className="text-sm text-center">
            &copy; {new Date().getFullYear()} Ветеринарная клиника «Мастино». Все права защищены.
          </p>
          <div className="flex gap-4">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Instagram
            </a>
            <a
              href={TWOGIS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              2GIS
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
