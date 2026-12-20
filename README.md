# Vaibhav Raghav · Portfolio

Personal site of Vaibhav Raghav, AI engineer and B.Tech CSE (AI) student at MIT Bengaluru.
It features Sticky, Looma, LIGHT, Wicko, Vakilix++ and Speechvision AI, plus every other public repo on my GitHub.

Built with Next.js 16, React 19, Tailwind CSS 4 and Framer Motion.

## How it works

- **All text lives in [`src/lib/content.ts`](src/lib/content.ts).** Edit profile, projects, experience and tools there.
- **The project list updates itself.** The page reads my public GitHub repos on the server and rebuilds at most once an hour, so a new repo appears without a redeploy.
- **Each project gets a generated logo.** [`src/lib/logo.ts`](src/lib/logo.ts) picks a symbol and colour from the repo's name, description, topics and language (voice → waveform, vision → eye, agents → node graph, …). A good description and topics on GitHub give a better logo.

### Adding a project

- **Automatic:** push a public repo with a description. It shows up under "Hackathons and experiments".
- **Featured:** add an entry to `FEATURED` in `content.ts`. A screenshot, video or step-by-step flow can go in `media`.
- **Hidden:** add the repo name to `HIDDEN_REPOS`.

## Run locally

```bash
npm install
npm run dev   # http://localhost:3000
```

## Environment variables

Set these in Vercel. All are server-only and never sent to the browser.

| Variable | Purpose |
| --- | --- |
| `EMAIL_USER`, `EMAIL_PASS` | Gmail address and app password for the contact form |
| `EMAIL_TO` | Where contact messages go (optional) |
| `GITHUB_TOKEN` | Raises GitHub's rate limit (optional) |

For local testing, put them in `.env.local`.
