'use client';

import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setShowScrollTop(window.scrollY > 320);
    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  return (
    <div className="fixed bottom-5 right-4 z-[60] flex flex-col items-center gap-3 sm:bottom-6 sm:right-6">
      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-800 shadow-lg transition hover:-translate-y-0.5 hover:bg-stone-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ea580c]"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}

      <a
        href="https://wa.me/919842100456?text=Hello%20KC%20Garments"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with KC Garments on WhatsApp"
        className="whatsapp-float flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl ring-4 ring-white/80 transition hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366]"
      >
        <svg viewBox="0 0 32 32" aria-hidden="true" className="h-8 w-8 fill-current">
          <path d="M16.02 3.2A12.72 12.72 0 0 0 5.07 22.4L3.2 28.8l6.56-1.72A12.77 12.77 0 1 0 16.02 3.2Zm0 23.3c-2 0-3.96-.54-5.67-1.57l-.41-.24-3.89 1.02 1.04-3.78-.27-.43A10.53 10.53 0 1 1 16.02 26.5Zm5.78-7.9c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.51-.16-.73.16-.22.32-.84 1.05-1.03 1.27-.19.21-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.59-.96-.85-1.61-1.9-1.8-2.22-.19-.32-.02-.5.14-.66.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.11-.22.05-.41-.03-.57-.08-.16-.73-1.75-1-2.4-.26-.63-.53-.55-.73-.56l-.62-.01c-.22 0-.57.08-.86.4-.3.33-1.13 1.1-1.13 2.68 0 1.59 1.16 3.12 1.32 3.34.16.22 2.28 3.48 5.52 4.88.77.33 1.37.53 1.84.68.77.24 1.47.2 2.02.12.62-.1 1.9-.78 2.17-1.53.27-.76.27-1.4.19-1.54-.08-.14-.3-.22-.62-.38Z" />
        </svg>
      </a>
    </div>
  );
}
