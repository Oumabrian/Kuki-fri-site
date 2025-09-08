"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";


export default function KukiFryUtawala() {
  return (
    <div className="min-h-screen bg-white text-gray-800 flex flex-col">
      {/* Hero Section */}
      <section className="text-center p-6 bg-yellow-100 flex flex-col items-center justify-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-2xl md:text-4xl font-bold mb-4"
        >
          Hot & Crispy Chicken + Fries at Kuki Fri Utawala 🍗🍟
        </motion.h1>
        <p className="mb-6 text-base md:text-lg max-w-xl">
          Fresh, affordable meals served daily – Order now!
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a href="https://wa.me/254112709748" target="_blank">
            <Button size="lg" className="rounded-2xl shadow-lg bg-green-600 hover:bg-green-700 text-white px-6 py-3">
              👉 Order on WhatsApp
            </Button>
          </a>
          <a href="tel:+254112709748">
            <Button size="lg" className="rounded-2xl shadow-lg bg-blue-600 hover:bg-blue-700 text-white px-6 py-3">
              📞 Call Now
            </Button>
          </a>
        </div>
      </section>

      {/* Menu Section */}
      <section className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { name: "Fries", price: "140/=", emoji: "🍟" },
          { name: "Plain piece of chicken", price: "180/=", emoji: "🍗" },
          { name: "Sausage", price: "60/=", emoji: "🌭" },
          { name: "Samosa", price: "50/=", emoji: "🥟" },
          { name: "1pc + chips", price: "300/=", emoji: "🍗🍟" },
          { name: "2pc + chips", price: "450/=", emoji: "🍗🍟" },
          { name: "3pc + chips", price: "600/=", emoji: "🍗🍟" },
          { name: "1pc + chips + 500ml soda", price: "400/=", emoji: "🥤🍗🍟" },
          { name: "2pc + chips + 350ml soda", price: "500/=", emoji: "🥤🍗🍟" },
          { name: "Family Combo", price: "1400/=", emoji: "👨‍👩‍👧‍👦🍗🍟" },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <Card className="rounded-2xl shadow-md hover:shadow-xl">
              <CardContent className="p-4 text-center flex flex-col items-center justify-center">
                <p className="text-3xl md:text-4xl">{item.emoji}</p>
                <h2 className="font-bold text-lg md:text-xl mt-2">{item.name}</h2>
                <p className="text-green-700 font-semibold text-base md:text-lg">{item.price}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </section>

      {/* Special Offers Section */}
      <section className="text-center bg-red-50 p-6 flex flex-col items-center justify-center">
        <h2 className="text-xl md:text-2xl font-bold mb-4 text-red-600">🔥 Special Offers & Discounts</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl">
          <div className="bg-white border border-red-400 rounded-2xl shadow-md p-4">
            <h3 className="font-bold text-lg md:text-xl mb-2">Tuesday Madness</h3>
            <p className="text-base md:text-lg">Buy 1pc + Chips at <span className="font-bold text-green-700">400/=</span> BUY ONE GET ONE FREE</p>
          </div>
          <div className="bg-white border border-red-400 rounded-2xl shadow-md p-4">
            <h3 className="font-bold text-lg md:text-xl mb-2">Family Friday</h3>
            <p className="text-base md:text-lg">Get the Family Combo at <span className="font-bold text-green-700">1,400/=</span></p>
          </div>
        </div>
        <p className="mt-4 text-base md:text-lg text-gray-700">Offers valid for a limited time – don’t miss out!</p>
      </section>

      {/* Customer Testimonials */}
      <section className="text-center bg-yellow-50 p-6 flex flex-col items-center justify-center">
        <h2 className="text-xl md:text-2xl font-bold mb-4 text-yellow-700">💬 What Our Customers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl">
          <div className="bg-white border border-yellow-300 rounded-2xl shadow-md p-4">
            <p className="italic mb-2">“The best chicken in Utawala! Crispy, juicy, and tasty.”</p>
            <p className="font-bold">– Sarah K.</p>
          </div>
          <div className="bg-white border border-yellow-300 rounded-2xl shadow-md p-4">
            <p className="italic mb-2">“Affordable prices and quick delivery. Highly recommend!”</p>
            <p className="font-bold">– James O.</p>
          </div>
          <div className="bg-white border border-yellow-300 rounded-2xl shadow-md p-4">
            <p className="italic mb-2">“My family loves the Friday Family Combo. Great value!”</p>
            <p className="font-bold">– Mary W.</p>
          </div>
        </div>
      </section>

      {/* Photo Gallery Section */}
      <section className="text-center bg-gray-50 p-6 flex flex-col items-center justify-center">
        <h2 className="text-xl md:text-2xl font-bold mb-4 text-gray-700">📸 Our Gallery</h2>
        <p className="mb-6 text-base md:text-lg">Take a look at our delicious meals and cozy Utawala branch.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl">
          {["/images/chicken1.jpg", "/images/chicken2.jpg", "/images/fries.jpg", "/images/combo.jpg", "/images/branch1.jpg", "/images/branch2.jpg"].map((src, i) => (
            <motion.img
              key={i}
              src={src}
              alt="Food or Branch"
              className="rounded-2xl shadow-md hover:scale-105 transition-transform duration-300"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            />
          ))}
        </div>
      </section>

      {/* Order Section */}
      <section className="text-center bg-gray-100 p-6 flex flex-col items-center justify-center">
        <h2 className="text-xl md:text-2xl font-bold mb-4">🚴 Order & Delivery</h2>
        <p className="mb-2 text-base md:text-lg">Delivery available in Utawala & nearby areas.</p>
        <p className="mb-4 text-base md:text-lg">Payment: Cash or M-Pesa 💵</p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a href="https://wa.me/254112709748" target="_blank">
            <Button className="rounded-2xl bg-green-600 hover:bg-green-700 text-white px-6 py-3">
              Order Now on WhatsApp
            </Button>
          </a>
          <a href="tel:+254112709748">
            <Button className="rounded-2xl bg-blue-600 hover:bg-blue-700 text-white px-6 py-3">
              📞 Call Now
            </Button>
          </a>
        </div>
      </section>

      {/* Payment Section */}
      <section className="text-center bg-green-50 p-6 flex flex-col items-center justify-center">
        <h2 className="text-xl md:text-2xl font-bold mb-4">💳 Easy Payments</h2>
        <p className="mb-2 text-base md:text-lg">Pay conveniently via M-Pesa Till Number:</p>
        <div className="bg-white border border-green-600 rounded-2xl shadow-md p-4 mb-4">
          <p className="text-lg md:text-xl font-bold text-green-700">Till Number: <span className="text-black">8705802</span></p>
        </div>
        <p className="text-base md:text-lg">Show the confirmation SMS at pickup or to the rider 🚴‍♂️</p>
      </section>

      {/* Subscribe Section */}
      <section className="text-center bg-blue-50 p-6 flex flex-col items-center justify-center">
        <h2 className="text-xl md:text-2xl font-bold mb-4 text-blue-700">📧 Subscribe for Offers</h2>
        <p className="mb-4 text-base md:text-lg">Sign up with your email to receive special discounts and updates.</p>
        <div className="flex flex-col sm:flex-row gap-2 w-full max-w-md">
          <Input type="email" placeholder="Enter your email" className="rounded-2xl border-blue-400" />
          <Button className="rounded-2xl bg-blue-600 hover:bg-blue-700 text-white px-6">Subscribe</Button>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="text-center bg-gray-50 p-6 flex flex-col items-center justify-center">
        <h2 className="text-xl md:text-2xl font-bold mb-4 text-gray-700">❓ Frequently Asked Questions</h2>
        <div className="max-w-3xl text-left space-y-4">
          <div className="bg-white border border-gray-300 rounded-2xl shadow-md p-4">
            <h3 className="font-bold">⏰ What are your opening hours?</h3>
            <p>We are open daily 24 hours.</p>
          </div>
          <div className="bg-white border border-gray-300 rounded-2xl shadow-md p-4">
            <h3 className="font-bold">🚚 Do you deliver?</h3>
            <p>Yes, we deliver in Utawala and nearby areas. Call or WhatsApp us to order.</p>
          </div>
          <div className="bg-white border border-gray-300 rounded-2xl shadow-md p-4">
            <h3 className="font-bold">💳 What payment methods do you accept?</h3>
            <p>We accept Cash and M-Pesa payments via Till Number 8705802.</p>
          </div>
          <div className="bg-white border border-gray-300 rounded-2xl shadow-md p-4">
            <h3 className="font-bold">🥡 Do you offer takeaway?</h3>
            <p>Yes, you can order for takeaway or dine-in at our Utawala branch.</p>
          </div>
        </div>
      </section>

      {/* Location & Contact */}
      <section className="p-6 text-center">
        <h2 className="text-xl md:text-2xl font-bold mb-4">📍 Find Us</h2>
        <p className="text-base md:text-lg">Utawala, at Astrol Petrol Station</p>
        <p className="text-base md:text-lg">Open Daily: 24 hours.</p>
        <p className="text-base md:text-lg">☎️ 0112709748 | WhatsApp Available</p>
        <div className="mt-4 w-full flex justify-center">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.123456789!2d36.955!3d-1.288!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f14abcd12345%3A0x1234567890abcdef!2sUtawala!5e0!3m2!1sen!2ske!4v112709748"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="rounded-2xl shadow-md"
          ></iframe>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-yellow-100 text-center p-4 mt-6">
        <p className="text-sm md:text-base">© 2025 Utawala Kuki Fry. All rights reserved.</p>
        <div className="flex justify-center space-x-4 mt-2 text-sm md:text-base">
          <a href="#">Facebook</a>
          <a href="#">Instagram</a>
          <a href="https://wa.me/254112709748" target="_blank">WhatsApp</a>
        </div>
      </footer>
    </div>
  );
}

