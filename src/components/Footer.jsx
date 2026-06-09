import { MessageCircle, Instagram } from 'lucide-react'
import { CONTACT } from '../data/menu'

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-brand-red text-white">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-4 py-8 sm:flex-row sm:items-start sm:justify-between sm:px-6 sm:py-10">
        <div className="text-center sm:text-left">
          <p className="text-lg font-extrabold">Buldog&apos;s</p>
          <p className="mt-1 text-sm text-red-100">O Verdadeiro Hot Dog Carioca</p>

          <div className="mt-4 space-y-2 text-sm">
            <p className="flex items-center justify-center gap-2 sm:justify-start">
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <a
                href={`https://wa.me/${CONTACT.whatsapp}`}
                className="font-semibold hover:underline focus-visible:outline-none"
              >
                {CONTACT.phone} / {CONTACT.phone2}
              </a>
            </p>
            <p className="flex items-center justify-center gap-2 sm:justify-start">
              <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold hover:underline focus-visible:outline-none"
              >
                {CONTACT.instagram}
              </a>
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center rounded-2xl bg-white p-3 shadow-lg">
          <img
            src="/images/qr-instagram.png"
            alt="QR Code do Instagram @buldogs.hotdogoficial"
            className="h-36 w-36 object-contain sm:h-40 sm:w-40"
            width={160}
            height={160}
          />
          <p className="mt-2 text-center text-xs font-bold uppercase tracking-wide text-brand-red">
            @buldogs.hotdogoficial
          </p>
        </div>
      </div>
    </footer>
  )
}
