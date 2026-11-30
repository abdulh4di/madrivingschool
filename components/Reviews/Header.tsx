import TestimonialsCarousel from "./TestimonialsCarousel";

export default function Header() {
  return (
    <header className="w-full pt-30 pb-8 md:pt-40 lg:mb-20">
      <div className="max-w-7xl mx-auto px-5">
        <h2 data-aos="fade-up" className="font-heading text-center text-[40px] md:text-[50px] leading-14">
          What My <br className="sm:hidden"/>Learners Say
        </h2>
      </div>

      {/* Open white band, as in the slider's own layout */}
      <div className="mt-10 w-full bg-white py-9 sm:py-15">
        <div className="mx-auto w-full max-w-360 px-5 md:px-8 lg:px-15">
          <TestimonialsCarousel />
        </div>
      </div>
    </header>
  );
}
