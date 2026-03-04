import CategoryCard from "@/components/CategoryCard";
import Link from "next/link";

const categories = [
  "Electrician",
  "Plumber",
  "Beautician",
  "Carpenter",
];

export default function Home() {
  return (
    <div className="space-y-16 bg-gray-100 min-h-screen p-4 md:p-8">

      {/* ================= HERO SECTION ================= */}
      <section
        className="
        bg-gradient-to-r
        from-indigo-500
        to-blue-500
        text-white
        rounded-2xl
        p-10
        md:p-16
        flex
        flex-col
        md:flex-row
        items-center
        justify-between
        shadow-lg
      "
      >
        <div className="max-w-xl">

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Find Trusted Local
            <br />
            Service Professionals
          </h1>

          <p className="text-lg mb-6 text-indigo-100">
            Book electricians, plumbers, beauticians and more —
            all at your convenience.
          </p>

          <Link
            href="/services"
            className="
              bg-white
              text-indigo-600
              px-6
              py-3
              rounded-lg
              font-semibold
              hover:bg-gray-200
              transition
              shadow-md
            "
          >
            Explore Services →
          </Link>

        </div>

        <img
          src="/hero-services.png"
          alt="services"
          className="w-80 mt-8 md:mt-0 drop-shadow-xl"
        />
      </section>

      {/* ================= CATEGORY SECTION ================= */}
      <section
        className="
          bg-gray-50
          rounded-2xl
          p-8
          shadow-md
        "
      >
        <h2 className="text-3xl font-bold mb-4 text-center">
          Popular Services
        </h2>

        <p className="text-center text-gray-500 mb-10">
          Choose from a wide range of trusted professionals
        </p>

        <div
          className="
          grid
          grid-cols-2
          sm:grid-cols-3
          md:grid-cols-4
          gap-6
        "
        >
          {categories.map((cat) => (
            <CategoryCard key={cat} title={cat} />
          ))}
        </div>
      </section>

      {/* ================= CTA SECTION ================= */}
      <section
        className="
          bg-gray-800
          text-white
          rounded-2xl
          p-10
          text-center
          shadow-lg
        "
      >
        <h2 className="text-2xl font-bold mb-3">
          Need Help Quickly?
        </h2>

        <p className="text-gray-300 mb-6">
          Book verified professionals near you in minutes.
        </p>

        <Link
          href="/services"
          className="
            bg-green-500
            text-white
            px-6
            py-3
            rounded-lg
            hover:bg-green-600
            transition
            shadow-md
          "
        >
          Book a Service Now
        </Link>
      </section>

    </div>
  );
}