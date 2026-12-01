import TestimonialsCarousel from "./TestimonialsCarousel";

export default function Header() {
  return (
    // Same moving gradient and bottom fade as the About page header
    <header className="relative w-full pt-30 pb-8 md:pt-40 lg:mb-20 bg-[linear-gradient(120deg,rgba(230,160,168,0.79)_0%,rgba(253,236,239,0.765216)_25%,rgba(243,243,243,0.79)_50%,rgba(253,236,239,0.765216)_75%,rgba(230,160,168,0.79)_100%)] bg-size-[200%_200%] animate-gradient">
      <div className="pointer-events-none absolute bottom-0 left-0 h-40 w-full bg-linear-to-b from-transparent to-[#F3F3F3]" />

      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-5">
          <h2 data-aos="fade-up" className="font-heading text-center text-[40px] md:text-[50px] leading-14">
            What My <br className="sm:hidden"/>Learners Say
          </h2>
        </div>

        <div className="mt-10 w-full py-9 sm:py-15">
          <div className="mx-auto w-full max-w-360 px-5 md:px-8 lg:px-15">
            <TestimonialsCarousel />
          </div>
        </div>
      </div>
    </header>
  );
}
