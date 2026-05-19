import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import HomeNavbar from "../components/HomeNavbar";
import HomeFooter from "../components/HomeFooter";
import {
  HiOutlinePhotograph,
  HiOutlineHeart,
  HiOutlineBell,
  HiOutlineSearch,
  HiOutlineUserGroup,
  HiOutlineShieldCheck,
} from "react-icons/hi";
import { FaLeaf, FaQuestionCircle, FaChalkboardTeacher } from "react-icons/fa";

const features = [
  {
    icon: FaQuestionCircle,
    title: "Ask & Share",
    description:
      "Post crop problems, farming tips, pest issues, and irrigation advice. Get answers from the community.",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    icon: HiOutlinePhotograph,
    title: "Crop Image Upload",
    description:
      "Upload photos so experts can identify diseases, insects, and nutrient deficiencies faster.",
    color: "bg-lime-100 text-lime-700",
  },
  {
    icon: FaChalkboardTeacher,
    title: "Expert Guidance",
    description:
      "Verified agriculture experts reply with detailed solutions, fertilizers, and best practices.",
    color: "bg-amber-100 text-amber-700",
  },
  {
    icon: HiOutlineHeart,
    title: "Like & Comment",
    description:
      "Interact with posts, reply to comments, and build a supportive farming community.",
    color: "bg-rose-100 text-rose-700",
  },
  {
    icon: HiOutlineBell,
    title: "Notifications",
    description:
      "Get notified when someone likes, comments, or when an expert replies to your question.",
    color: "bg-sky-100 text-sky-700",
  },
  {
    icon: HiOutlineSearch,
    title: "Search & Filter",
    description:
      "Find posts by crop name, disease, or category. Filter by latest, most liked, or crop-wise.",
    color: "bg-violet-100 text-violet-700",
  },
];

const problems = [
  "Crop diseases without quick expert help",
  "Low awareness of modern farming techniques",
  "Difficulty reaching agriculture experts",
  "Delayed solutions relying only on local advice",
];

const userTypes = [
  {
    emoji: "👨‍🌾",
    role: "Farmers",
    points: ["Ask questions", "Upload crop photos", "Share experiences", "Connect with others"],
  },
  {
    emoji: "👨‍🏫",
    role: "Agriculture Experts",
    points: ["Answer questions", "Provide guidance", "Verified expert badge", "Best answer highlight"],
  },
];

const flowSteps = [
  { step: "1", title: "Register / Login", desc: "Create your farmer profile with village & crops" },
  { step: "2", title: "Create Post", desc: "Ask a question or share farming experience" },
  { step: "3", title: "Upload Image", desc: "Add crop photos for better diagnosis" },
  { step: "4", title: "Get Replies", desc: "Community & experts respond with solutions" },
  { step: "5", title: "Engage", desc: "Like, comment, and receive notifications" },
];

const samplePosts = [
  {
    category: "Crop problem",
    title: "Tomato leaves are drying — what should I do?",
    author: "Ramesh · Junagadh",
    likes: 24,
    comments: 8,
  },
  {
    category: "Farming tip",
    title: "Best time for cotton irrigation this season",
    author: "Expert Priya · Verified",
    likes: 56,
    comments: 12,
  },
  {
    category: "Pest issue",
    title: "White spots on wheat — is it a fungus?",
    author: "Suresh · Anand",
    likes: 18,
    comments: 5,
  },
];

const categories = ["Crop problems", "Farming tips", "Pest issues", "Irrigation advice"];

export default function Home() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-emerald-50">
        <p className="text-emerald-700">Loading...</p>
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/feed" replace />;
  }

  return (
    <div className="min-h-screen bg-[#f8faf8] text-gray-900">
      <HomeNavbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/10 via-lime-50 to-amber-50" />
        <div className="absolute top-20 right-0 w-72 h-72 bg-emerald-400/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-lime-400/15 rounded-full blur-3xl" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-sm font-medium">
                <FaLeaf className="w-4 h-4" />
                Agriculture + Social Community
              </span>
              <img
              src="/logo.png"
              alt="KhedutConnect"
              className="w-20 h-20 object-contain"
            />
            <span className="text-xl font-bold text-emerald-700">
              KhedutConnect
            </span>
             
              <p className="mt-6 text-lg text-gray-600 leading-relaxed max-w-xl">
                Ask agriculture questions, share farming experiences, upload crop images,
                get expert guidance, and connect with farmers — like Facebook, Quora & Instagram,
                built only for agriculture.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/register"
                  className="px-6 py-3.5 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition shadow-lg shadow-emerald-600/25"
                >
                  Join as Farmer — Free
                </Link>
                <Link
                  to="/login"
                  className="px-6 py-3.5 rounded-xl border-2 border-emerald-200 text-emerald-800 font-semibold hover:bg-emerald-50 transition"
                >
                  Sign in
                </Link>
              </div>
              <div className="mt-10 flex flex-wrap gap-6 text-sm text-gray-500">
                <span className="flex items-center gap-2">
                  <HiOutlineUserGroup className="w-5 h-5 text-emerald-600" />
                  Growing community
                </span>
                <span className="flex items-center gap-2">
                  <HiOutlineShieldCheck className="w-5 h-5 text-emerald-600" />
                  Expert verified answers
                </span>
              </div>
            </div>

            {/* Preview feed card */}
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-xl shadow-emerald-900/10 border border-emerald-100 p-6 rotate-1 hover:rotate-0 transition-transform duration-300">
                <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wide mb-4">
                  Community feed preview
                </p>
                <div className="space-y-4">
                  {samplePosts.map((post) => (
                    <article
                      key={post.title}
                      className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-100"
                    >
                      <span className="text-xs font-medium text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                        {post.category}
                      </span>
                      <h3 className="mt-2 font-semibold text-gray-900 text-sm">{post.title}</h3>
                      <p className="mt-1 text-xs text-gray-500">{post.author}</p>
                      <div className="mt-2 flex gap-4 text-xs text-gray-400">
                        <span>❤️ {post.likes}</span>
                        <span>💬 {post.comments}</span>
                      </div>
                    </article>
                  ))}
                </div>
                <p className="mt-4 text-center text-xs text-gray-400">
                  Trending questions & crop discussions
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="py-16 bg-white border-y border-emerald-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900">The problem we solve</h2>
            <p className="mt-3 text-gray-600">
              Rural farmers often depend only on local advice. KhedutConnect brings
              reliable guidance online, in one simple platform.
            </p>
          </div>
          <ul className="mt-10 grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {problems.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 p-4 rounded-xl bg-red-50/50 border border-red-100 text-gray-700 text-sm"
              >
                <span className="text-red-400 shrink-0">✕</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900">Everything farmers need</h2>
            <p className="mt-3 text-gray-600">
              From questions to crop photos — a complete MERN-powered agriculture community.
            </p>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, description, color }) => (
              <div
                key={title}
                className="p-6 rounded-2xl bg-white border border-emerald-100 shadow-sm hover:shadow-md hover:border-emerald-200 transition"
              >
                <div className={`inline-flex p-3 rounded-xl ${color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="mt-4 font-semibold text-gray-900">{title}</h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories sidebar preview */}
      <section className="py-16 bg-emerald-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-3 gap-10 items-center">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold">Browse by category</h2>
              <p className="mt-3 text-emerald-100/90">
                Find the right discussions — crop problems, tips, pests, and irrigation.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {categories.map((cat) => (
                  <span
                    key={cat}
                    className="px-4 py-2 rounded-full bg-emerald-800/80 border border-emerald-700 text-sm font-medium"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-emerald-800/50 rounded-2xl p-6 border border-emerald-700">
              <p className="text-sm font-semibold text-emerald-200 uppercase tracking-wide">
                Example question
              </p>
              <p className="mt-3 text-lg font-medium italic">
                &ldquo;My tomato plant leaves are drying. What should I do?&rdquo;
              </p>
              <p className="mt-4 text-sm text-emerald-200/80">
                — Posted by a farmer · 8 expert replies
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* User types */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-bold text-center text-gray-900">Built for everyone in agriculture</h2>
          <div className="mt-12 grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {userTypes.map(({ emoji, role, points }) => (
              <div
                key={role}
                className="p-8 rounded-2xl border border-emerald-100 bg-gradient-to-br from-white to-emerald-50/30"
              >
                <span className="text-4xl">{emoji}</span>
                <h3 className="mt-4 text-xl font-bold text-gray-900">{role}</h3>
                <ul className="mt-4 space-y-2">
                  {points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="text-emerald-500">✓</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-gradient-to-b from-lime-50 to-emerald-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-bold text-center text-gray-900">How it works</h2>
          <div className="mt-12 flex flex-col md:flex-row gap-4 md:gap-2">
            {flowSteps.map(({ step, title, desc }, i) => (
              <div key={step} className="flex-1 relative">
                <div className="p-5 rounded-2xl bg-white border border-emerald-100 shadow-sm h-full">
                  <span className="inline-flex w-8 h-8 items-center justify-center rounded-full bg-emerald-600 text-white text-sm font-bold">
                    {step}
                  </span>
                  <h3 className="mt-3 font-semibold text-gray-900">{title}</h3>
                  <p className="mt-1 text-sm text-gray-600">{desc}</p>
                </div>
                {i < flowSteps.length - 1 && (
                  <span className="hidden md:block absolute top-1/2 -right-2 text-emerald-300 text-xl">
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech & future */}
      <section className="py-16 border-t border-emerald-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl font-bold text-gray-900">Powered by MERN Stack</h2>
          <p className="mt-2 text-gray-600 text-sm max-w-xl mx-auto">
            React · Tailwind · Node.js · Express · MongoDB · JWT · Cloudinary · Socket.io
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 text-xs">
            {["AI Chatbot", "Weather API", "Voice posting", "Gujarati & Hindi", "Nearby farmers"].map(
              (tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-full bg-gray-100 text-gray-600 border border-gray-200"
                >
                  {tag} — coming soon
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-gradient-to-r from-emerald-600 to-lime-600 p-10 md:p-14 text-center text-white shadow-xl shadow-emerald-600/20">
            <h2 className="text-3xl font-bold">Start solving farming problems digitally</h2>
            <p className="mt-3 text-emerald-50 max-w-lg mx-auto">
              Join KhedutConnect — share knowledge, get expert help, and grow with your community.
            </p>
            {!isAuthenticated && (
              <Link
                to="/register"
                className="inline-block mt-8 px-8 py-3.5 rounded-xl bg-white text-emerald-700 font-semibold hover:bg-emerald-50 transition"
              >
                Create free account
              </Link>
            )}
          </div>
        </div>
      </section>

      <HomeFooter />
    </div>
  );
}
