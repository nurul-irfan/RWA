const AssetsOriginatedSection = () => {
  return (
    <section className="relative py-20 overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* MAIN GRID */}
        <div className="grid lg:grid-cols-2 items-end">
          
          {/* LEFT CONTENT */}
          <div className="relative z-10 flex justify-end">
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-10 w-full lg:max-w-none">
              <h4 className="text-4xl font-bold tracking-widest text-white/90 mb-3">
                ASSETS ORIGINATED:
              </h4>

              <h2 className="text-5xl lg:text-6xl font-bold text-white mb-2">
                $12.37m
              </h2>

              <p className="text-4xl font-bold text-white/90 mb-12">
                Powered by DefiLlama
              </p>

              <p className="text-sm leading-relaxed text-white/60">
                Estate Protocol is building the next-generation suite of
                institutional grade real estate products. We tokenize high
                quality, regulated real estate — transforming properties into
                fractionalized digital assets through blockchain technology,
                ensuring security, transparency, and efficiency.
              </p>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="/img/assets-city.svg"
                alt="Tokenized Real Estate City"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AssetsOriginatedSection;
