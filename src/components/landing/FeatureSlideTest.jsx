import React from 'react';

export default function FeatureSlide() {
  return (
    <section className="py-20 px-6 flex flex-col items-center bg-black">
      <h2 className="text-4xl font-bold text-white mb-8">Everything you need to survive</h2>
      <p className="text-gray-300 mb-12">Scroll through our complete toolkit</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
        <div className="bg-gray-900 p-6 rounded-lg border border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-2">Burn Breakdown</h3>
          <p className="text-gray-400">See exactly where your money goes</p>
        </div>
        <div className="bg-gray-900 p-6 rounded-lg border border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-2">AI Board Advisor</h3>
          <p className="text-gray-400">Claude analyzes your financials</p>
        </div>
        <div className="bg-gray-900 p-6 rounded-lg border border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-2">Scenario Modeling</h3>
          <p className="text-gray-400">Stress-test your financial model</p>
        </div>
      </div>
    </section>
  );
}
