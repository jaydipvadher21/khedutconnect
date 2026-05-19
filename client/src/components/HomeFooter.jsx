import { Link } from "react-router-dom";

export default function HomeFooter() {
  return (
    <footer className="bg-emerald-950 text-emerald-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 font-bold text-white text-lg">
              <span aria-hidden>🌾</span>
              KhedutConnect
            </div>
            <p className="mt-3 text-sm text-emerald-200/80 leading-relaxed">
              A digital community for farmers to ask questions, share experiences,
              and get expert guidance on agriculture.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-white text-sm uppercase tracking-wide">
              Platform
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link to="/register" className="hover:text-white transition">
                  Join as farmer
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition">
                  Sign in
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white text-sm uppercase tracking-wide">
              Categories
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-emerald-200/80">
              <li>Crop problems</li>
              <li>Farming tips</li>
              <li>Pest issues</li>
              <li>Irrigation advice</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white text-sm uppercase tracking-wide">
              Coming soon
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-emerald-200/80">
              <li>AI crop assistant</li>
              <li>Weather updates</li>
              <li>Multi-language (Gujarati, Hindi)</li>
              <li>Nearby farmers</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-emerald-800 text-center text-sm text-emerald-300/70">
          © {new Date().getFullYear()} KhedutConnect — Farmer Community & Help Platform
        </div>
      </div>
    </footer>
  );
}
