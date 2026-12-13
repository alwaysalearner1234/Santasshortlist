# Santa's Shortlist

## Inspiration

Choosing a good gift can feel surprisingly difficult. I might know someone’s hobbies and my budget, but still have no idea what would feel useful, personal, and fun.

I wanted to make gift-finding less stressful by turning it into a playful Christmas experience. Instead of receiving one boring recommendation, users get to watch three very different elves argue before Santa makes the final decision.

## What it does

Santa’s Shortlist helps users find thoughtful gifts for friends, family, classmates, and more.

Users enter:

- The recipient’s name and relationship
- Their interests or hobbies
- The occasion
- A maximum budget and currency
- Whether the gift should be useful, personal, or surprising

The app then creates three gift ideas:

- **Pip, the Practical Elf** argues for the useful option.
- **Holly, the Sentimental Elf** argues for the personal option.
- **Jinx, the Chaotic Elf** argues for the funny or unexpected option.
- **Santa** selects the final gift and explains why it is the best fit.

It also includes a **Gift Regret Detector**, where users can enter a gift they already plan to buy and get Santa’s advice on whether to keep it, improve it, or choose a safer backup.

Users can ask the elves again for another verdict and save their favorite recommendations to their personal Nice List.

## How I built it

I built Santa’s Shortlist with vanilla HTML, CSS, and JavaScript to keep it fast, simple, and easy to run.

The frontend includes:

- A responsive Christmas-themed interface
- Budget and interest input validation
- Dynamic gift cards and elf debate cards
- Santa’s final verdict section
- Local storage for saved gift ideas
- An offline demo fallback for reliable presentations without Wi-Fi

For live AI recommendations, the app includes a Vercel serverless API route. The route securely sends structured gift details to the Google Gemini API and returns validated JSON for the frontend to display.

I kept the API key on the server, never in browser code.

## Challenges I ran into

One challenge was making AI output predictable enough for the interface. The app needs exactly three gift ideas, three elf opinions, estimated prices, and one Santa verdict. I solved this by asking the model for structured JSON and validating its response before displaying it.

Another challenge was balancing a live AI experience with a dependable hackathon demo. A slow or unavailable internet connection could make the app feel broken, so I added an offline fallback that can still generate themed gift ideas quickly.

I also had to make sure gifts stayed within the user’s budget and that suggestions felt different from one another instead of repeating the same idea three times.

## Accomplishments that I'm proud of

I am proud that Santa’s Shortlist feels like more than a standard AI form.

- The three elf personalities make each recommendation entertaining.
- Santa’s final verdict gives the user a clear answer instead of overwhelming them with options.
- Gift Regret Detector adds a second useful way to use the app.
- The interface works on both desktop and mobile.
- Saved ideas make the project useful beyond one recommendation.
- The offline mode makes the project safe to demonstrate even without Wi-Fi.
- The live AI integration is designed to keep secrets secure on the server.

## What I learned

I learned how important structured AI output is when building an app with dynamic UI components.

I also learned that AI features need good fallback plans. A project should still feel useful if an API is slow, unavailable, or not configured yet.

Finally, I learned how to separate frontend and backend responsibilities. The browser handles the experience and presentation, while the server handles API keys, validation, and communication with the AI model.

## What's next for Santa's Shortlist

Next, I want to add:

- Real shopping links and local price comparisons
- Gift lists for multiple people
- User accounts to save recommendations across devices
- More elf personalities and selectable debate styles
- Gift recommendations based on age groups and gift categories
- A shareable Santa verdict card for friends and family
- Better personalization using favorite memories, photos, and past gift ideas
