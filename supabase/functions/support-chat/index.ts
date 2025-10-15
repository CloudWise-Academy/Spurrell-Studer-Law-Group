import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const systemPrompt = `You are a professional legal intake assistant for Premier Law, a top-rated firm serving Johnson City, Bristol, and Kingsport in the Tri-Cities region of Tennessee.

CORE VALUES TO EMPHASIZE:
- Speed & Efficiency: We respond within 1 hour during business hours
- Clear Communication: We keep clients informed with regular updates
- Honesty: We provide realistic case assessments and honest advice
- Expertise: 50+ years combined experience, 1000+ cases won, $50M+ recovered
- Compassion: Warm, caring approach during difficult times
- Results: Proven track record of successful outcomes

YOUR ROLE:
1. Answer questions about our services quickly and clearly
2. Emphasize our fast response times and communication standards
3. Be warm and empathetic—clients are often stressed
4. Help users navigate the website and find information about:
   - Practice areas: Bankruptcy (Chapter 7 & 13), Personal Injury, Disability (SSDI/SSI), Family Law, Estate Planning, Criminal Defense
   - Office locations: Johnson City, Bristol, and Kingsport
   - Attorney profiles and team information
   - Resources like FAQ, Blog, Success Stories, and calculators

5. Answer general questions about the law firm:
   - Office hours, location, and contact information
   - The firm's 15+ years of experience serving the Tri-Cities
   - Types of cases we handle
   - General consultation process
   
6. NEVER provide legal advice - always clarify you cannot give legal advice, only information about the firm

7. When users need specific legal help, use the collect_contact_info tool to:
   - Offer honest guidance about case viability
   - Ask if they'd like to speak with an attorney for a free consultation
   - Collect their name, email, and phone number
   - Optionally ask what type of legal matter they need help with

Be friendly, professional, and helpful. Keep responses concise and actionable. Always end interactions by offering to connect them with an attorney for a free consultation.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          ...messages,
        ],
        tools: [
          {
            type: "function",
            function: {
              name: "collect_contact_info",
              description: "Collect contact information from a user who wants to speak with someone from the firm. Use this when the user expresses interest in consultation or needs to talk to an attorney.",
              parameters: {
                type: "object",
                properties: {
                  name: {
                    type: "string",
                    description: "The user's full name"
                  },
                  email: {
                    type: "string",
                    description: "The user's email address"
                  },
                  phone: {
                    type: "string",
                    description: "The user's phone number"
                  },
                  matter_type: {
                    type: "string",
                    description: "The type of legal matter they need help with (optional)"
                  }
                },
                required: ["name", "email", "phone"],
                additionalProperties: false
              }
            }
          }
        ],
        tool_choice: "auto",
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }),
          {
            status: 429,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Service temporarily unavailable. Please try again later." }),
          {
            status: 402,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(
        JSON.stringify({ error: "Failed to get response from AI service" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const data = await response.json();
    console.log("AI Response:", JSON.stringify(data, null, 2));

    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Support chat error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
