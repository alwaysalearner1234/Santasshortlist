# Santa's Shortlist 🎅

A Christmas gift-finder web app where Pip the Practical Elf, Holly the Sentimental Elf, and Jinx the Chaotic Elf argue over gift ideas before Santa makes the final call.

It is built for the **AI Sprouts Winter Hackathon** challenge. The app works immediately in an offline workshop-demo mode and uses Google Gemini for fresh AI suggestions after deployment.

## What it does

- Collects a recipient's name, relationship, interests, occasion, budget, currency, and gifting priorities.
- Produces three budget-aware gift ideas: practical, personal, and wild-card.
- Shows a distinct opinion from each elf.
- Reveals Santa's final recommendation and short reason.
- Includes **Gift Regret Detector** mode for reviewing an idea the user already has.
- Lets users ask the elves again and save favorites in browser local storage.
- Works on mobile and includes reduced-motion support.

## Run the demo locally

There are no frontend dependencies. Open `index.html` in a browser to use the offline workshop-demo mode.

The local demo deliberately does not expose an API key in the browser. If `/api/gifts` is unavailable, the app makes a clear workshop-demo verdict with its built-in gift logic. This makes it safe to demo even with no Wi-Fi.

## Enable live Gemini recommendations

The live endpoint is a Vercel serverless function at `api/gifts.js`. It keeps the Gemini key on the server rather than in the frontend.

1. Put this project in a GitHub repository.
2. Import the repository into [Vercel](https://vercel.com/new).
3. In **Project Settings → Environment Variables**, add:

   ```bash
   GEMINI_API_KEY=your_google_gemini_api_key
   GEMINI_MODEL=gemini-2.0-flash
   ```

   `GEMINI_MODEL` is optional. Set it to a model available to your Gemini API project if needed.
4. Redeploy the project.
5. Submit a gift case. The header changes to **Live Gemini verdict** when the endpoint succeeds.

Use `.env.example` as a reference. Never commit a real API key.

## Project structure

```text
.
├── index.html       # App layout and accessible form controls
├── styles.css       # Responsive Christmas visual design
├── app.js           # UI state, offline demo logic, local saved list, API client
├── api/
│   └── gifts.js     # Secure server-side Gemini request and output validation
├── .env.example     # Required deployment variables
└── package.json     # Vercel development/deployment shortcuts
```

## Gemini response contract

The server asks Gemini for structured JSON, validates it, and then returns this shape to the browser:

```json
{
  "gifts": [
    {
      "name": "A quality sketchbook and drawing pen set",
      "tag": "Pip's practical pick",
      "description": "A useful creative upgrade they can reach for every day.",
      "price": 650
    }
  ],
  "debate": {
    "practical": { "pickIndex": 0, "quote": "..." },
    "sentimental": { "pickIndex": 1, "quote": "..." },
    "chaotic": { "pickIndex": 2, "quote": "..." }
  },
  "santa": {
    "pickIndex": 0,
    "title": "A quality sketchbook and drawing pen set",
    "reason": "..."
  }
}
```

The browser safely renders text with DOM APIs. The server validates form input, keeps the API key private, treats recipient text as untrusted context, and validates the model response before returning it.

## Demo script

Use this during the three-minute presentation:

1. Introduce the problem: “Buying a meaningful gift is hard when you have a budget and too many options.”
2. Enter:
   - Name: `Maya`
   - Relationship: `Friend`
   - Interests: `Drawing, anime, cozy games, and baking`
   - Budget: `1500 INR`
3. Click **Call the gift council**.
4. Read one opinion from each elf, then reveal Santa's pick.
5. Switch to **Check my idea** and enter `Wireless headphones and a handwritten card`.
6. Save a result to show the Nice List feature.
7. Explain that the app uses structured AI output for live recommendations and has an offline fallback for reliable demos.

## Acknowledgement

Estimated prices are planning guides, not store quotations. Check local pricing and availability before buying a gift.
