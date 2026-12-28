# GPT-6 — Make Something Matter (Remotion recut)

A vertical 78.8-second cinematic edit using the custom MP3 supplied by the user.

## Benchmark accuracy
The four score cards are published results for **GPT-6 Astra**, not a claim that every GPT-6 variant or this exact ChatGPT session achieves the same result:
- GPQA Diamond: 96.0%
- FrontierMath Tier 4 (v2): 97.6%
- ARC-AGI-3: 99.9%
- Terminal-Bench 4.0: 57.9%

Source: OpenAI, “GPT-6 Astra: A new generation of intelligence”
https://openai.com/index/gpt-6-astra/

Benchmark scores are task-specific; they are not a universal measure of intelligence. OpenAI notes results can vary by evaluation setup and model configuration.

## Render
Requires Node.js:
```bash
npm install
npm run dev
npm run build
```
Output: `out/gpt6-reel.mp4`

Composition: 1080x1920, 30 fps, 78.8 seconds.
Audio: `public/custom-song.mp3`.
Edit text, scene timing, and benchmark cards in `src/Video.tsx`.
