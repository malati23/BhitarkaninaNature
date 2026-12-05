export function WhatsAppButton() {
  const phoneNumber = '918328898151';
  const message = encodeURIComponent(
    'Hello, I would like to inquire about Bhitarkanika Mangroves Home Stay and sanctuary tours.'
  );
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat on WhatsApp (+91 83288 98151)"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.4)] transition-transform duration-300 hover:scale-110 hover:bg-[#20bd5a] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 sm:bottom-6 sm:right-6"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-7 w-7 fill-current"
        aria-hidden="true"
      >
        <path d="M16.004 2.667C8.64 2.667 2.67 8.637 2.67 16c0 2.35.614 4.643 1.78 6.664L2.56 29.333l6.842-1.795A13.28 13.28 0 0 0 16.004 29.333C23.367 29.333 29.337 23.363 29.337 16c0-7.363-5.97-13.333-13.333-13.333Zm0 24.444a11.06 11.06 0 0 1-5.641-1.545l-.405-.24-4.06 1.065 1.084-3.958-.264-.42a11.06 11.06 0 0 1-1.696-5.902c0-6.113 4.974-11.087 11.088-11.087 6.113 0 11.087 4.974 11.087 11.087 0 6.114-4.974 11.088-11.087 11.088Zm6.082-8.304c-.333-.167-1.972-.973-2.278-1.084-.305-.111-.527-.167-.75.167-.222.333-.861 1.084-1.055 1.306-.195.222-.389.25-.722.083-.333-.167-1.407-.519-2.68-1.653-.991-.884-1.66-1.976-1.855-2.309-.194-.333-.021-.513.146-.679.15-.149.333-.389.5-.583.167-.195.222-.333.333-.556.111-.222.056-.417-.028-.583-.083-.167-.75-1.806-1.028-2.473-.27-.65-.545-.562-.75-.572-.194-.01-.417-.012-.639-.012a1.225 1.225 0 0 0-.889.417c-.305.333-1.167 1.14-1.167 2.778 0 1.639 1.195 3.223 1.361 3.445.167.222 2.35 3.589 5.694 5.033.796.344 1.417.549 1.901.703.798.254 1.525.218 2.099.132.64-.096 1.972-.806 2.25-1.584.278-.778.278-1.445.195-1.584-.083-.139-.306-.222-.639-.389Z" />
      </svg>
    </a>
  );
}
