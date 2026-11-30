import Link from "next/link";

export default function SocialFloaters() {
  return (
    <div className="fixed bottom-6 right-5 z-[60] flex flex-col gap-3">
      <Link
        href="/register"
        aria-label="Get a free certificate"
        title="Get Free Certificate"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-accent to-gradient-end text-white shadow-lg transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <svg
          aria-hidden="true"
          className="h-7 w-7"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
        >
          <circle cx="12" cy="10.5" r="5.25" />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m8.25 14.25-1.5 7.125L12 18.75l5.25 2.625-1.5-7.125"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m10.5 10.5 1.125 1.125L13.5 9.75"
          />
        </svg>
      </Link>
      <a
        href="https://www.instagram.com/skilltamilnadu/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visit Skill Tamil Nadu on Instagram"
        title="Instagram"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white shadow-lg transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink-400"
      >
        <svg
          aria-hidden="true"
          className="h-7 w-7"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
        </svg>
      </a>
      <a
        href="https://wa.me/919384846877"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Skill Tamil Nadu on WhatsApp"
        title="WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-400"
      >
        <svg
          aria-hidden="true"
          className="h-7 w-7"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M20.25 11.625a8.25 8.25 0 0 1-12.14 7.28L3 20.25l1.345-4.935A8.25 8.25 0 1 1 20.25 11.625Z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8.25 8.625c.375 2.25 2.25 4.125 4.5 4.875l1.125-1.125 2.25 1.125c-.375 1.125-1.125 1.5-2.25 1.5-3.375-.375-6.75-3.375-7.125-6.75 0-1.125.375-1.875 1.5-2.25l1.125 2.25-1.125.375Z"
          />
        </svg>
      </a>
    </div>
  );
}
