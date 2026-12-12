# Interactive Prototype Studio

A small UI/UX learning project for building, presenting, and testing clickable prototypes. The workspace simulates a design tool around **Offbeat**, a fictional event-discovery app.

## What you can try

- Follow a four-screen booking flow from event discovery to ticket confirmation.
- Click the phone prototype's cards, navigation, and ticket controls to move between screens.
- Change the transition in the Prototype panel and preview the animation.
- Toggle click targets to reveal interactive hotspots.
- Add the Saved events screen to the flow.
- Present the prototype in a distraction-free preview.
- Open the task tutorial for a three-step walkthrough.
- Collect a quick clarity rating and written feedback. The response count is saved in this browser using local storage.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To verify a production build:

```bash
npm run build
npm run preview
```

## GitHub

Create an empty repository on GitHub, then use the repository's **Add file** / upload workflow or run these commands from this folder after replacing the remote URL:

```bash
git init
git add .
git commit -m "Build interactive prototype studio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/interactive-prototype-studio.git
git push -u origin main
```

The prototype is front-end only. Feedback is stored locally in the current browser and is not shared across testers or devices.
