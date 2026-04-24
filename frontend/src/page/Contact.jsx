import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully ");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="flex min-h-screen bg-[#0f172a] text-white">

      <main className="flex-1 p-6 md:p-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          
          <div>
            <p className="text-orange-400 font-semibold mb-3">CONTACT US</p>
            <h1 className="text-4xl md:text-5xl font-black mb-5">
              Get in <span className="text-orange-500">Touch</span>
            </h1>
            <p className="text-gray-300 mb-8 leading-relaxed">
              Have a question, problem, or business request? Send us a message
              and our support team will contact you soon.
            </p>

            <div className="space-y-5">
              <div className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl">
                <Mail className="text-orange-500" />
                <span>support@ecommerce.com</span>
              </div>

              <div className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl">
                <Phone className="text-orange-500" />
                <span>+252 61 234 5678</span>
              </div>

              <div className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl">
                <MapPin className="text-orange-500" />
                <span>Mogadishu, Somalia</span>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl"
          >
            <h2 className="text-2xl font-bold mb-6">Send Message</h2>

            <input
              type="text"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full mb-4 px-4 py-4 rounded-2xl bg-white/10 border border-white/10 outline-none focus:border-orange-500"
              required
            />

            <input
              type="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full mb-4 px-4 py-4 rounded-2xl bg-white/10 border border-white/10 outline-none focus:border-orange-500"
              required
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              className="w-full mb-5 px-4 py-4 rounded-2xl bg-white/10 border border-white/10 outline-none focus:border-orange-500 resize-none"
              required
            />

            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 transition py-4 rounded-2xl font-bold flex items-center justify-center gap-2"
            >
              <Send size={20} />
              Send Message
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

export default Contact;