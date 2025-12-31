"use client";

import { useState } from "react";
import Link from "next/link";

interface Step {
  id: string;
  title: string;
  description: string;
  status: "todo" | "done" | "paused";
}

export default function PathPage() {
  // Mock data - in real app, this would come from API
  const [goal] = useState("Find clarity and take first steps toward career change");
  const [blockers] = useState(["Fear of failure", "Lack of clear direction", "Time constraints"]);
  const [steps, setSteps] = useState<Step[]>([
    {
      id: "1",
      title: "Write down 3 things you enjoy doing",
      description: "Take 15 minutes to list activities that make you lose track of time or feel energized.",
      status: "todo"
    },
    {
      id: "2",
      title: "List your current skills",
      description: "Make a list of skills you already have, both professional and personal.",
      status: "todo"
    },
    {
      id: "3",
      title: "Explore 2 realistic career paths",
      description: "Research 2 careers that align with your interests and skills.",
      status: "todo"
    },
    {
      id: "4",
      title: "Choose one learning resource",
      description: "Pick one book, course, or website to start learning about your chosen path.",
      status: "todo"
    }
  ]);

  const updateStepStatus = (stepId: string, status: "todo" | "done" | "paused") => {
    setSteps(prev =>
      prev.map(step =>
        step.id === stepId ? { ...step, status } : step
      )
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "done": return "text-green-600 bg-green-100";
      case "paused": return "text-yellow-600 bg-yellow-100";
      default: return "text-gray-600 bg-gray-100";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "done": return "✅";
      case "paused": return "⏸️";
      default: return "⏳";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Link href="/" className="text-indigo-600 hover:text-indigo-800 mb-4 inline-block">
            ← Back to Home
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Your Path Forward</h1>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">🎯 Your Goal</h2>
          <p className="text-gray-700">{goal}</p>
        </div>

        {blockers.length > 0 && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">⚠️ Potential Blockers</h2>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              {blockers.map((blocker, index) => (
                <li key={index}>{blocker}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">🪜 Your Steps</h2>
          <div className="space-y-4">
            {steps.map((step, index) => (
              <div key={step.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">
                      Step {index + 1}: {step.title}
                    </h3>
                    <p className="text-gray-600 mt-1">{step.description}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(step.status)}`}>
                    {getStatusIcon(step.status)} {step.status}
                  </span>
                </div>
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() => updateStepStatus(step.id, "done")}
                    className="px-3 py-1 bg-green-100 text-green-800 rounded hover:bg-green-200 text-sm"
                  >
                    Mark Done
                  </button>
                  <button
                    onClick={() => updateStepStatus(step.id, "paused")}
                    className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded hover:bg-yellow-200 text-sm"
                  >
                    Pause
                  </button>
                  <button
                    onClick={() => updateStepStatus(step.id, "todo")}
                    className="px-3 py-1 bg-gray-100 text-gray-800 rounded hover:bg-gray-200 text-sm"
                  >
                    Reset
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-600 mb-4">
            Remember: Take it one step at a time. There's no rush.
          </p>
          <Link
            href="/"
            className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
          >
            Start New Situation
          </Link>
        </div>
      </div>
    </div>
  );
}