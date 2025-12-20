// Access the API key from environment variables
const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY; 

export const generateStory = async (inputText, advancedOptions) => {
  // Mock response if no API key is set
  if (!API_KEY || API_KEY === 'YOUR_GEMINI_API_KEY') {
    console.log("Using mock response because API Key is not set.");
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(`(Mock Story - Please set your Gemini API Key in src/services/storyGenerator.js)
        
एकदा एका गावात एक हुशार मुलगा राहत होता. त्याचे नाव होते राजू. 
(Once upon a time in a village lived a clever boy named Raju...)
        
Input received: ${inputText.substring(0, 20)}...
Options: ${advancedOptions ? JSON.stringify(advancedOptions) : 'None'}
        
ही फक्त एक झलक आहे. खरी गोष्ट API key टाकल्यावर येईल.`);
      }, 1500);
    });
  }

  let prompt = `Story brief:
- Core description: ${inputText}
`;

  if (advancedOptions) {
    prompt += `- Characters to use consistently:
${advancedOptions.characters || 'Default characters'}
- Genre: ${advancedOptions.genre || 'Fiction'}
- Writing style: ${advancedOptions.writingStyle || 'Standard'}
- Literary inspiration: ${advancedOptions.inspiration || 'None'}
- Target length: about ${advancedOptions.wordLength || 2000} words (±10%)
- Chapter count: Exactly ${advancedOptions.chapters || 2} chapters, each headed as "Chapter N: <title>"
- Plot twists to integrate organically:
${advancedOptions.plotTwist || 'None'}
- Ending mood/type: ${advancedOptions.ending || 'Open-ended'}
- Location: ${advancedOptions.location || 'Maharashtra'}
`;
  }

  prompt += `
Output rules:
1. Deliver only the story prose broken into the requested chapters.
2. Keep voice, tone, and character motivations steady throughout.
3. Avoid bullet lists, explanations, or meta commentary.
4. Ensure every chapter advances the plot and reflects Maharashtrian context (places, festivals, idioms).
5. Close with the specified ending mood without introducing new characters in the final paragraph.
6. Context: Ensure the food, weather, and cultural mannerisms reflect this location

Note : If you are provided a transcript, Strictly change the story characters, location, etc and tweak the theme a little. 
Ensure that the Output is strictly in standard story format, It must not contain Time specifiers from the Transript.
`;

  // Use selected model or default
  const model = advancedOptions?.model || 'gemini-2.5-flash';
  // Fallback to gemini-1.5-flash if 2.5 is not available/valid in the API endpoint construction logic below
  // For now, we construct the URL dynamically.
  // Note: 'gemini-2.5-flash' might not be a valid endpoint yet. If it fails, the user might need to select another.
  // Common valid models: gemini-pro, gemini-1.5-flash, gemini-1.5-pro
  
  const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${API_KEY}`;

  let fullStory = "";
  let conversationHistory = [
    {
      role: "user",
      parts: [{ text: prompt }]
    }
  ];

  try {
    // Loop for continuation (max 3 turns to prevent infinite loops)
    for (let i = 0; i < 3; i++) {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: conversationHistory,
          generationConfig: {
            maxOutputTokens: 8192,
            temperature: 0.7,
          }
        }),
      });

      const data = await response.json();

      if (data.error) {
        throw new Error(data.error.message);
      }

      if (data.candidates && data.candidates.length > 0) {
        const candidate = data.candidates[0];
        const contentPart = candidate.content?.parts?.[0]?.text || "";
        
        fullStory += contentPart;

        // Check if we need to continue
        if (candidate.finishReason === "MAX_TOKENS") {
          // Append the model's response to history
          conversationHistory.push({
            role: "model",
            parts: [{ text: contentPart }]
          });
          // Ask to continue
          conversationHistory.push({
            role: "user",
            parts: [{ text: "Continue the story from where you left off." }]
          });
          console.log("Story truncated, requesting continuation...");
        } else {
          // Finished successfully or other reason
          break;
        }
      } else {
        if (i === 0) throw new Error("No story generated. Please try again.");
        break;
      }
    }

    return fullStory;

  } catch (error) {
    console.error("API Call Failed:", error);
    throw error;
  }
};
