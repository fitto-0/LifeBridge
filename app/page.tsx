import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          🌉 LifeBridge
        </h1>
        <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
          Turn life confusion into clear next steps. When you feel stuck or overwhelmed,
          we help you clarify, structure, and move forward—one small step at a time.
        </p>
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">How it works</h2>
          <div className="grid md:grid-cols-3 gap-6 text-left">
            <div className="text-center">
              <div className="text-3xl mb-2">📝</div>
              <h3 className="font-semibold mb-2">Share Your Situation</h3>
              <p className="text-gray-600">Write freely about what's troubling you. No judgment, just clarity.</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">🪜</div>
              <h3 className="font-semibold mb-2">Get Your Path</h3>
              <p className="text-gray-600">We break it down into small, doable steps with gentle guidance.</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">✅</div>
              <h3 className="font-semibold mb-2">Take Action</h3>
              <p className="text-gray-600">Track your progress at your own pace, with no pressure.</p>
            </div>
          </div>
        </div>
        <Link
          href="/situation"
          className="inline-block bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
        >
          Start Your Journey
        </Link>
      </div>
    </div>
  );
}
