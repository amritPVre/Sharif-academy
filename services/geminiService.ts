// Note: This service has been updated to use the Deepseek model via OpenRouter API.

export const generateStudyQuestions = async (topic: string): Promise<string> => {
  // IMPORTANT: Replace <YOUR_OPENROUTER_API_KEY> with your actual OpenRouter API key.
  const apiKey = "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"; 
  const siteUrl = "https://sharif-saabs-academy.ai-studio.app"; // Optional: Replace with your actual site URL for rankings
  const siteName = "Sharif Saab's Academy"; // Optional: Replace with your actual site name for rankings

  if (apiKey === "<YOUR_OPENROUTER_API_KEY>") {
    throw new Error("Please replace <YOUR_OPENROUTER_API_KEY> with your actual OpenRouter API key in geminiService.ts");
  }

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "HTTP-Referer": siteUrl,
        "X-Title": siteName,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        "model": "google/gemma-7b-it:free",
        "messages": [
          { 
            "role": "system", 
            "content": "You are an expert tutor for IGCSE and A-Level Physics and Math." 
          },
          { 
            "role": "user", 
            "content": `Generate 3 challenging study questions about the following topic: "${topic}". The questions should be suitable for a high school student. Present them as a numbered list. Do not provide the answers.` 
          }
        ]
      })
    });

    if (!response.ok) {
        const errorData = await response.json();
        console.error("OpenRouter API Error:", JSON.stringify(errorData, null, 2));
        // Provide a more specific error if the API key is missing
        if (response.status === 401) {
             throw new Error("Authentication error. Please check your OpenRouter API key.");
        }
        throw new Error(`API request failed with status ${response.status}: ${errorData.error?.message || 'Unknown error'}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices.length > 0 && data.choices[0].message?.content) {
        return data.choices[0].message.content.trim();
    } else {
        console.error("Unexpected API response structure:", data);
        throw new Error("Failed to get a valid response from the AI model.");
    }

  } catch (error) {
    console.error("Error generating content with OpenRouter API:", error);
    // Pass the specific error message to the UI
    if (error instanceof Error) {
        throw new Error(error.message);
    }
    throw new Error("Failed to communicate with the AI model.");
  }
};
