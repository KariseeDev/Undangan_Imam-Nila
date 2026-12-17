import { Heart } from "lucide-react";
import { wedding } from "@/config/wedding";
import { OrnateCorners } from "@/components/Ornaments";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const qrisImage = `${import.meta.env.BASE_URL}images/ContohQRIS.png`;

/** Gift donasi digital menggunakan gambar QRIS yang disediakan. */
export default function Gift() {
  return (
    <section id="gift" className="bg-night-jawa relative overflow-hidden">
      <div className="bg-kawung-dark absolute inset-0 opacity-[0.1]" aria-hidden="true" />
      <div className="relative mx-auto max-w-3xl px-6 py-20 sm:py-24">
        <SectionHeading
          tone="light"
          eyebrow="Tanda Kasih"
          title="Gift untuk Mempelai"
          sub="Doa restu Anda adalah hadiah terindah bagi kami. Namun, apabila berkenan berbagi tanda kasih, dapat disampaikan melalui QRIS berikut."
        />

        <Reveal delay={160}>
          <div className="paper-card ornate-frame relative mx-auto mt-12 max-w-md rounded-xl p-7 text-center sm:p-9">
            <OrnateCorners />
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 bg-gold/15">
              <Heart className="h-5 w-5 text-gold-dark" />
            </span>
            <h3 className="font-display mt-4 text-3xl font-semibold text-brown">Kirim Gift</h3>
            <p className="mt-2 text-sm leading-relaxed text-brown-mid">
              Pindai QRIS untuk mengirimkan donasi dan tanda kasih.
            </p>

            <div className="mx-auto mt-6 flex w-64 max-w-full items-center justify-center rounded-xl border border-gold-dark/40 bg-white p-3 shadow-inner">
              <img
                src={qrisImage}
                alt="Kode QRIS untuk donasi kepada mempelai"
                className="h-auto max-h-72 w-full object-contain"
                loading="lazy"
              />
            </div>
            <p className="mt-4 text-xs leading-relaxed text-brown-mid">
              Pindai kode QRIS di atas melalui aplikasi pembayaran pilihan Anda.
            </p>
            <div className="gold-rule mx-auto mt-6 w-28" />
            <p className="font-script mt-5 text-3xl text-brown">Terima kasih atas doa dan kasihnya</p>
            <p className="mt-2 text-xs tracking-wide text-gold-dark">{wedding.coupleShort}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
