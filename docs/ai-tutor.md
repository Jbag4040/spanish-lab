# Switching on the AI tutor

The AI tutor is written and tested, and stays hidden until its server has an address. It gives ten spoken missions, free
conversation, corrections of the learner's writing, marks for the writing papers of the practice exams, and "Why?" after a mistake.

The server is a Cloudflare Worker (`worker/`), like Thai Lab's. It needs the owner's Cloudflare login, so nobody else can do this step:

1. In a terminal, in the folder `worker/`: `npx wrangler login`, then `npx wrangler deploy`. It answers with an address such as
   `https://spanish-lab-ai.<your-name>.workers.dev`.
2. Put that address into `js/ai.js`, between the empty quotes after `BASE =`.
3. Put it into `index.html` too, in the line `Content-Security-Policy`, after `connect-src … https://linux-lab-api.jmayo-dev.workers.dev`.
4. `npm test`, commit, push. The tab "AI" appears.

The worker asks the existing Lab account server who is signed in (`LAB` in `worker/wrangler.jsonc`), so the learner needs a free account.
Limits per day are in the same file. Nothing that a learner types is stored.
