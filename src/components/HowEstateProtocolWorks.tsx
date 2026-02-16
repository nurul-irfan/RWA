import React from "react";

const HowEstateProtocolWorks = () => {
  return (
    <section className="relative py-24 overflow-hidden  text-white">
      <div className="container relative z-10 mx-auto px-4 max-w-6xl">
        
        {/* TITLE */}
        <h2 className="text-center text-3xl lg:text-5xl font-bold tracking-tight mb-24 uppercase">
          HOW ESTATE PROTOCOL WORKS
        </h2>

        <div className="space-y-12 lg:space-y-6">

          {/* STEP 1 */}
          <div className="flex flex-col lg:flex-row items-center gap-8">
            {/* Image */}
            <div className="w-full lg:w-1/2 flex justify-center lg:justify-end relative">
              <div className="absolute w-64 h-64 bg-purple-600/20 blur-[80px] rounded-full" />
              <img
                src="/img/step-house-1.svg"
                alt="Select Property"
                className="relative z-10 w-64 lg:w-80"
              />
            </div>

            {/* Card */}
            <div className="w-full lg:w-1/2">
              <div className="mx-auto lg:mx-0 lg:max-w-lg bg-black/40 border border-purple-900/50 rounded-[24px] p-10 backdrop-blur-md">
                <h3 className="text-3xl lg:text-3xl font-bold mb-3 tracking-wide lg:whitespace-nowrap">
                  SELECT A PROPERTY
                </h3>
                <p className="text-gray-400 font-medium">
                  Choose from our expert curated investment options
                </p>
              </div>
            </div>
          </div>

          {/* STEP 2 */}
          <div className="flex flex-col-reverse lg:flex-row items-center gap-8">
            {/* Card */}
            <div className="w-full lg:w-1/2">
              <div className="mx-auto lg:ml-auto lg:max-w-lg bg-black/40 border border-purple-900/50 rounded-[24px] p-10 backdrop-blur-md">
                <h3 className="text-3xl lg:text-3xl font-bold mb-3 tracking-wide lg:whitespace-nowrap">
                  SELECT NUMBER OF TOKENS
                </h3>
                <p className="text-gray-400 font-medium">
                  Choose from our expert curated investment options
                </p>
              </div>
            </div>

            {/* Image */}
            <div className="w-full lg:w-1/2 flex justify-center lg:justify-start relative">
              <div className="absolute w-64 h-64 bg-purple-600/20 blur-[80px] rounded-full" />
              <img
                src="/img/step-house-2.svg"
                alt="Select Tokens"
                className="relative z-10 w-64 lg:w-80"
              />
            </div>
          </div>

          {/* STEP 3 */}
          <div className="flex flex-col lg:flex-row items-center gap-8">
            {/* Image */}
            <div className="w-full lg:w-1/2 flex justify-center lg:justify-end relative">
              <div className="absolute w-64 h-64 bg-purple-600/20 blur-[80px] rounded-full" />
              <img
                src="/img/step-house-3.svg"
                alt="Collect Rent"
                className="relative z-10 w-64 lg:w-80"
              />
            </div>

            {/* Card */}
            <div className="w-full lg:w-1/2">
              <div className="mx-auto lg:mx-0 lg:max-w-lg bg-black/40 border border-purple-900/50 rounded-[24px] p-10 backdrop-blur-md">
                <h3 className="text-3xl lg:text-3xl font-bold mb-3 tracking-wide lg:whitespace-nowrap">
                  COLLECT RENTAL INCOME
                </h3>
                <p className="text-gray-400 font-medium">
                  Earn rent from every token you own in that property
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HowEstateProtocolWorks;
