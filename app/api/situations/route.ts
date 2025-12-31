import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// Mock step generation - in real app, this would use AI or predefined logic
function generateSteps(description: string, emotionTags: string[]) {
  const steps = [
    {
      title: "Reflect on your current situation",
      description: "Take 10 minutes to write down what's working and what's not in your current situation.",
      order: 1
    },
    {
      title: "Identify your core values",
      description: "List 3-5 values that are most important to you right now.",
      order: 2
    },
    {
      title: "Explore one small change",
      description: "Think of one small, low-risk action you could take this week.",
      order: 3
    },
    {
      title: "Seek support",
      description: "Talk to one trusted person about how you're feeling.",
      order: 4
    }
  ];

  // Customize based on emotions
  if (emotionTags.includes('overwhelmed')) {
    steps[0].description = "Take a deep breath and write down just one thing that's bothering you most.";
  }

  if (emotionTags.includes('afraid')) {
    steps[2].description = "Think of one small, safe action that moves you slightly forward.";
  }

  return steps;
}

export async function POST(request: NextRequest) {
  try {
    const { title, description, emotionTags } = await request.json();

    if (!description || description.trim().length === 0) {
      return NextResponse.json({ error: 'Description is required' }, { status: 400 });
    }

    // For MVP, create a mock user or use a default
    // In real app, this would come from auth
    const userId = 'mock-user-id';

    // Create situation
    const situation = await prisma.situation.create({
      data: {
        userId,
        title: title || 'Untitled Situation',
        description,
        emotionTags: emotionTags || []
      }
    });

    // Generate steps
    const stepData = generateSteps(description, emotionTags || []);

    const steps = await Promise.all(
      stepData.map(step =>
        prisma.step.create({
          data: {
            situationId: situation.id,
            title: step.title,
            description: step.description,
            order: step.order
          }
        })
      )
    );

    return NextResponse.json({
      situation,
      steps,
      pathUrl: `/path/${situation.id}`
    });
  } catch (error) {
    console.error('Error creating situation:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}