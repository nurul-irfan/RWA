import { Link } from "react-router-dom";
import {
  Twitter,
  Github,
  MessageCircle,
  Mail,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden  text-white">
      {/* TOP CONTENT */}
      <div className="container mx-auto px-6 lg:px-10 pt-20 pb-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

          {/* LEFT: BRAND + NEWSLETTER */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo/logo.svg" alt="Estate Protocol" className="h-10" />
              <span className="font-bold text-xl tracking-wide">
                ESTATE PROTOCOL
              </span>
            </div>

            <p className="text-sm text-white/60 mb-4">
              Address: 25 SE 2nd Ave Ste 550 PMB 884 Miami, FL 33131
            </p>

            <p className="uppercase text-xs tracking-widest text-white/70 mb-4">
              Get early access to the best properties
            </p>

            <div className="flex items-center gap-3 mb-2">
              <input
                type="email"
                placeholder="Enter Your Email Address"
                className="w-full bg-transparent border-b border-white/20 text-sm py-2 outline-none placeholder:text-white/40"
              />
              <button className="text-sm uppercase tracking-wider flex items-center gap-1 text-white/80 hover:text-white">
                Submit
              </button>
            </div>

            <p className="text-xs text-white/40">
              We value your inbox: no spam, only important news.
            </p>
          </div>

          {/* COMPANY */}
          <div>
            <h4 className="text-sm font-semibold mb-4">COMPANY</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li><Link to="/about" className="hover:text-white">About Us</Link></li>
              <li><Link to="/careers" className="hover:text-white">Careers</Link></li>
              <li><Link to="/properties" className="hover:text-white">Properties</Link></li>
            </ul>
          </div>

          {/* RESOURCES */}
          <div>
            <h4 className="text-sm font-semibold mb-4">RESOURCES</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li><Link to="/marketplace" className="hover:text-white">Marketplace</Link></li>
              <li><Link to="/about" className="hover:text-white">About</Link></li>
              <li><Link to="/blog" className="hover:text-white">Blog</Link></li>
            </ul>
          </div>

          {/* CONNECT */}
          <div>
            <h4 className="text-sm font-semibold mb-4">CONNECT</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li><Link to="/privacy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-white">Terms of Use</Link></li>
              <li><Link to="/support" className="hover:text-white">Support</Link></li>
            </ul>
          </div>
        </div>

        {/* DISCLAIMER + SOCIAL */}
        <div className="mt-16 flex flex-col lg:flex-row justify-between gap-10">
          <p className="text-[14px] leading-relaxed text-white/30 max-w-4xl">
            This information is not an offer to invest in any token. Fund or other opportunity is provided
            for informational only. Past performance does not guarantee future results. Returns are
            calculated based on the rental payments distributed throughout the year by the sourcing partner
            and the appreciation in value based on the difference between purchase price and annual property
            appraisal. Individual investor returns may vary based on timing of their investments and
            assumptions. Performance returns are shown net of all fees, costs, and expenses associated with
            the asset. Estate International Inc. is not a registered broker-dealer or investment advisor.
          </p>

          <div className="flex items-end gap-3">
            <a className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center">
              <Mail size={16} />
            </a>
            <a className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center">
              <MessageCircle size={16} />
            </a>
            <a className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center">
              <Twitter size={16} />
            </a>
            <a className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center">
              <Github size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* BIG TEXT */}
      <div className="border-t border-white/5 py-10">
        <h2
          className="text-center font-extrabold tracking-widest text-6xl lg:text-9xl bg-clip-text text-transparent"
          style={{
            backgroundImage: "url('/img/estate-texture.svg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          ESTATE PROTOCOL
        </h2>
      </div>
    </footer>
  );
};

export default Footer;
