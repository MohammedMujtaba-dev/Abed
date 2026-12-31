function Contact() {
  return (
    <div className="min-h-[90vh] bg-[#faf8f4] bg-gradient-to-br from-[#382a12] via-[#0c0a06] to-[#d9b98c]">
      <div className="">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
          <div className="max-w-2xl">
            <p className="text-sm text-gray-200 mb-4 uppercase tracking-widest">
              Get in touch
            </p>

            <h1 className="text-4xl sm:text-5xl font-medium text-gray-200 leading-tight mb-6">
              We'd love to hear from you.
            </h1>

            <p className="text-gray-200 text-base sm:text-lg leading-8 mb-10">
              Have a question or need some information? Feel free to reach out
              to us through email. We'll be happy to hear from you.
            </p>

            <div className="border-t border-amber-100/20 pt-7">
              <p className="text-sm text-gray-200 mb-3">Email us at</p>

              <a
                href="mailto:hello@example.com"
                className="text-xl sm:text-2xl text-gray-200 hover:text-amber-100 transition break-all"
              >
                hello@example.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
