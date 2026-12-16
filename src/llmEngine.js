const handleAnalyze = async () => {
  onUpdate({ loading: true });
  const apiKey = process.env.REACT_APP_GROQ_API_KEY;

  const systemPrompt = `You are a career path engine. You must output ONLY valid JSON.
  Schema Requirements:
  - topGaps: Array of {name, priority, category, relevance, url}
  - roadmapSteps: Array of {id, title, desc, details, time}
  - practiceData: Array of {category, icon, problems: [{id, title, diff, url}]}
  Strictly no prose or markdown formatting outside the JSON object.`;

  const userPrompt = `Target Role: ${selectedRole}. Current Skills: ${skills.join(", ")}. 
  Generate a personalized gap analysis, 5 roadmap steps, and 2 categories of practice problems.`;

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        temperature: 0.1, // Low temperature ensures consistent JSON structure
        response_format: { type: "json_object" } // Forces Llama into JSON mode
      })
    });

    const data = await response.json();
    const result = JSON.parse(data.choices[0].message.content);

    // This ensures the App.js state is updated with the exact keys Roadmap/Practice expect
    onUpdate({ 
      stream: result.stream || selectedRole,
      topGaps: result.topGaps,
      roadmapSteps: result.roadmapSteps,
      practiceData: result.practiceData,
      loading: false 
    });
    
    navigate("/gap");
  } catch (error) {
    console.error("Llama Linkage Error:", error);
    onUpdate({ loading: false });
  }
};