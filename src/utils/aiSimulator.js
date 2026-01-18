export const simulateAIProcessing = async (text) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(generateResponse(text));
        }, 2500); // 2.5s delay for realism
    });
};

const generateResponse = (text) => {
    const lowerText = text.toLowerCase();

    // 1. Party / Event Planning
    if (lowerText.includes('party') || lowerText.includes('birthday') || lowerText.includes('event')) {
        return {
            title: "Event Planning Strategy",
            summary: "I've outlined a step-by-step strategy to host an unforgettable event while keeping your stress levels low.",
            steps: [
                { action: "Define the core details: Budget, Date, and Guest List size.", tip: "Set a spreadsheet for this immediately." },
                { action: "Secure a venue or prepare your home space.", tip: "If hosting at home, declutter the main areas first." },
                { action: "Send out invitations (digital or physical).", tip: "Ask for RSVPs by a specific date." },
                { action: "Plan the menu and drinks.", tip: "Account for dietary restrictions early." },
                { action: "Create a playlist and decoration mood board.", tip: "Lighting sets the mood more than decorations do." }
            ]
        };
    }

    // 2. Travel / Trip
    if (lowerText.includes('trip') || lowerText.includes('travel') || lowerText.includes('vacation')) {
        return {
            title: "Travel Itinerary Blueprint",
            summary: "Here is a structured approach to planning your trip, ensuring you see everything without burning out.",
            steps: [
                { action: "Lock in flights and primary accommodation.", tip: "Book flexible rates if possible." },
                { action: "Create a rough potential itinerary per day.", tip: "Leave one day completely free for spontaneity." },
                { action: "Research local transportation options.", tip: "Download offline maps for the area." },
                { action: "Check visa and vaccination requirements.", tip: "Do this today as it can take time." },
                { action: "Pack light using a checklist.", tip: "Roll clothes to save space." }
            ]
        };
    }

    // 3. Work / Project
    if (lowerText.includes('project') || lowerText.includes('work') || lowerText.includes('deadline')) {
        return {
            title: "Project Execution Plan",
            summary: "I've broken down your project into manageable phases to ensure you hit that deadline.",
            steps: [
                { action: "Define the Minimum Viable Product (MVP) or core goal.", tip: "What is the one thing that MUST be done?" },
                { action: "Break down the timeline into weekly sprints.", tip: "Work backwards from the deadline." },
                { action: "Identify potential bottlenecks or dependencies.", tip: "Who brings what to the table?" },
                { action: "Schedule deep-work blocks for the hardest tasks.", tip: "Turn off notifications during these blocks." },
                { action: "Set up a daily check-in (even with yourself).", tip: "Track progress, not just activity." }
            ]
        };
    }

    // Default: General Productivity
    return {
        title: "Productivity Plan",
        summary: "Based on your thoughts, here is a clear path forward to get organized and take action.",
        steps: [
            { action: "Brain dump everything onto a single list.", tip: "Get it all out of your head first." },
            { action: "Prioritize the top 3 most urgent items.", tip: "Ignore the rest until these are done." },
            { action: "Break the first task into a 5-minute starter step.", tip: "Momentum is key." },
            { action: "Remove distractions from your workspace.", tip: "Put your phone in another room." },
            { action: "Review your progress after 2 hours.", tip: "Take breaks to recharge." }
        ]
    };
};
