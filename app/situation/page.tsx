"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SituationPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [emotionTags, setEmotionTags] = useState<string[]>([]);
  const router = useRouter();

  const emotions = ["stressed", "confused", "afraid", "overwhelmed", "lost", "anxious"];

  const handleEmotionToggle = (emotion: string) => {
    setEmotionTags(prev =>
      prev.includes(emotion)
        ? prev.filter(e => e !== emotion)
        : [...prev, emotion]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // For now, just navigate to a mock path page
    // Later, we'll save to database and generate steps
    router.push("/path/mock");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Share Your Situation
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
              What's the main thing you're dealing with? (Optional title)
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="e.g., Career change, Relationship issues..."
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Tell us more about what's going on. Write freely.
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={8}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="What's troubling you? Why does it feel hard? What have you tried?"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              How are you feeling? (Select all that apply)
            </label>
            <div className="flex flex-wrap gap-2">
              {emotions.map((emotion) => (
                <button
                  key={emotion}
                  type="button"
                  onClick={() => handleEmotionToggle(emotion)}
                  className={`px-3 py-1 rounded-full text-sm border ${
                    emotionTags.includes(emotion)
                      ? "bg-indigo-100 border-indigo-300 text-indigo-800"
                      : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {emotion}
                </button>
              ))}
            </div>
          </div>

          <div className="text-center">
            <button
              type="submit"
              className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-50"
              disabled={!description.trim()}
            >
              Get My Path
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}