import { Link } from "react-router-dom";
import GetProduct from "./getProduct";
import Contact from "./Contact";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <div className="bg-[#0f172a] text-white">
        <section className="relative py-20 px-6 overflow-hidden">
          <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-orange-500 rounded-full blur-3xl opacity-20"></div>
          <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-orange-400 rounded-full blur-3xl opacity-10"></div>

          <div className="container mx-auto flex flex-col md:flex-row items-center relative z-10">
            <div className="md:w-1/2 text-center md:text-left mb-10 md:mb-0">
              <p className="text-orange-400 font-semibold mb-3">WELCOME</p>

              <h1 className="text-4xl md:text-6xl font-black leading-tight mb-6 uppercase tracking-tighter italic">
                Welcome to{" "}
                <span className="text-orange-500">E-Commerce</span> Store
              </h1>

              <p className="text-gray-300 text-lg md:text-xl mb-8 max-w-lg font-medium">
                Discover the highest quality electronics and the latest fashion
                trends. Experience premium service with lightning-fast delivery.
              </p>

              <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
                <Link
                  to="/GetProduct"
                  className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-xl font-bold text-lg transition shadow-xl shadow-orange-500/20 text-center"
                >
                  Shop Now
                </Link>

                <Link
                  to="/contact"
                  className="border-2 border-white/20 hover:border-orange-500 text-white px-10 py-4 rounded-xl font-bold text-lg transition text-center"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            <div className="md:w-1/2 flex justify-center">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Shopping Experience"
                  className="rounded-[2.5rem] shadow-2xl w-full max-w-md transform hover:rotate-1 transition duration-500 border-4 border-white/10"
                />

                <div className="absolute -bottom-6 -left-6 bg-[#111827] p-5 rounded-2xl shadow-2xl hidden md:block border border-white/10">
                  <p className="text-orange-500 font-black text-xl">
                    50% Discount 🎉
                  </p>
                  <p className="text-gray-400 text-sm font-bold uppercase tracking-widest">
                    On your first order
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                icon: "🚚",
                title: "Fast Delivery",
                text: "We deliver your products to your doorstep within 24 hours anywhere in the city.",
              },
              {
                icon: "🛡️",
                title: "Secure Shopping",
                text: "Your money and data are safe with our secure payment gateways.",
              },
              {
                icon: "🎧",
                title: "24/7 Support",
                text: "Our customer assistance team is ready to help you at any hour.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white/10 p-10 rounded-[2rem] shadow-sm border border-white/10 text-center hover:border-orange-500/60 hover:shadow-xl hover:shadow-orange-500/10 hover:-translate-y-2 transition-all duration-300"
              >
                <div className="text-5xl mb-6">{item.icon}</div>
                <h3 className="text-xl font-black text-orange-500 mb-3 uppercase italic">
                  {item.title}
                </h3>
                <p className="text-gray-300 font-medium tracking-tight">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="container mx-auto px-6 mb-10">
          <h2 className="text-3xl font-black text-white uppercase italic border-b-4 border-orange-500 inline-block pb-2">
            New Arrivals
          </h2>
        </div>
      </div>

      <GetProduct />
      <Contact />
      <Footer />
    </>
  );
}

export default Home;