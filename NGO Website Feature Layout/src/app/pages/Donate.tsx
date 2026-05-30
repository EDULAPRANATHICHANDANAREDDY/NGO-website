import { useState } from "react";
import { Heart, CreditCard, Wallet, Building, Check, Shield } from "lucide-react";

export function Donate() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(50);
  const [customAmount, setCustomAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "bank" | "wallet">("card");

  const predefinedAmounts = [25, 50, 100, 250, 500, 1000];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Heart className="w-16 h-16 mx-auto mb-6" fill="currentColor" />
          <h1 className="text-5xl font-bold mb-6">Donate Us</h1>
          <p className="text-xl text-emerald-50 max-w-2xl mx-auto">
            Your generous contribution helps us continue our mission to empower communities and create lasting change. Every donation makes a difference.
          </p>
        </div>
      </section>

      {/* Purpose Note */}
      <section className="py-6 bg-emerald-50 border-b border-emerald-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 flex-shrink-0" />
            <p className="text-gray-700">
              <span className="font-semibold text-emerald-700">Feature Purpose:</span> This donation page allows users to contribute funds easily and support NGO activities through secure and transparent donation channels.
            </p>
          </div>
        </div>
      </section>

      {/* Donation Form Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 md:p-12">
            {/* Amount Selection */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Select Donation Amount</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                {predefinedAmounts.map((amount) => (
                  <button
                    key={amount}
                    onClick={() => {
                      setSelectedAmount(amount);
                      setCustomAmount("");
                    }}
                    className={`p-4 rounded-xl border-2 font-semibold transition-all ${
                      selectedAmount === amount
                        ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                        : "border-gray-300 hover:border-emerald-400"
                    }`}
                  >
                    ${amount}
                  </button>
                ))}
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Or enter custom amount
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-lg">
                    $
                  </span>
                  <input
                    type="number"
                    value={customAmount}
                    onChange={(e) => {
                      setCustomAmount(e.target.value);
                      setSelectedAmount(null);
                    }}
                    placeholder="Enter amount"
                    className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-xl focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Payment Method</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                  onClick={() => setPaymentMethod("card")}
                  className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                    paymentMethod === "card"
                      ? "border-emerald-600 bg-emerald-50"
                      : "border-gray-300 hover:border-emerald-400"
                  }`}
                >
                  <CreditCard className="w-8 h-8 text-emerald-600" />
                  <span className="font-semibold">Credit Card</span>
                </button>
                <button
                  onClick={() => setPaymentMethod("bank")}
                  className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                    paymentMethod === "bank"
                      ? "border-emerald-600 bg-emerald-50"
                      : "border-gray-300 hover:border-emerald-400"
                  }`}
                >
                  <Building className="w-8 h-8 text-emerald-600" />
                  <span className="font-semibold">Bank Transfer</span>
                </button>
                <button
                  onClick={() => setPaymentMethod("wallet")}
                  className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                    paymentMethod === "wallet"
                      ? "border-emerald-600 bg-emerald-50"
                      : "border-gray-300 hover:border-emerald-400"
                  }`}
                >
                  <Wallet className="w-8 h-8 text-emerald-600" />
                  <span className="font-semibold">Digital Wallet</span>
                </button>
              </div>
            </div>

            {/* Donor Information */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Full Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-gray-700 font-medium mb-2">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2">
              <Heart className="w-6 h-6" fill="currentColor" />
              Donate Now - ${selectedAmount || customAmount || "0"}
            </button>

            {/* Security Notice */}
            <div className="mt-6 flex items-center justify-center gap-2 text-gray-600">
              <Shield className="w-5 h-5" />
              <span className="text-sm">Secure payment processing with SSL encryption</span>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Your Donation Makes a Real Impact
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                <Check className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">$25</h3>
              <p className="text-gray-600">Provides school supplies for 5 children</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                <Check className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">$100</h3>
              <p className="text-gray-600">Plants 50 trees in conservation areas</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                <Check className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">$500</h3>
              <p className="text-gray-600">Funds a community awareness campaign</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
