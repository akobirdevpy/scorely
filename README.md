# Scorely IELTS Prep

Build Scorely — Initial Product Prototype

Build the first version of Scorely, a modern IELTS preparation and assessment platform.

This is not just a marketing landing page. I want to see what the actual product will look and feel like when a student uses it.

The goal is to create a polished, realistic, responsive MVP prototype with a few functional interactions and realistic sample data.

1. Brand Identity

Use my uploaded logo as the official Scorely logo. (Attached image: the logo mark — three rounded navy bars of increasing height. Use it as-is; crop away the black bars at the top and bottom edges of the screenshot only, without altering the mark.)

- Primary color: Deep navy (#080B2D)
- Secondary color: Blue (#3478F6)
- Background: White (#FFFFFF) and light grey (#F4F7FC)
- Typography: Modern, clean sans-serif.
- Design direction: Minimalist, premium, professional EdTech SaaS.

Do not redesign or modify the uploaded logo.

Avoid excessive gradients, unnecessary animations, oversized rounded cards, and generic AI-generated illustrations.

2. Main Application Structure

Build the following pages:

A. Landing Page (/)
A professional homepage introducing Scorely.
Include:
- Navigation with logo, Features, Practice, About, Sign in.
- A strong headline explaining Scorely's value.
- Primary CTA: Start Practicing.
- A preview of the student dashboard.
- Four IELTS skill sections: Listening, Reading, Writing, Speaking.
- A simple explanation of how Scorely works.
- A clean footer.
The landing page should feel like the entrance to a real software product, not the entire product.

B. Student Dashboard (/dashboard)
This is the most important page.
Create a realistic student dashboard containing:
- Welcome message.
- Overall estimated IELTS band score.
- Individual skill scores.
- Progress visualization.
- Recent practice activity.
- Available mock tests.
- Recommended next steps.
- Quick access to all four IELTS skills.
Use believable sample data rather than empty placeholders.

C. Practice Page (/practice)
Create a page where students can explore available IELTS practice materials.
Include:
- Listening practice.
- Reading practice.
- Writing practice.
- Speaking practice.
- Full mock tests.
Each section should have a title, short description, difficulty level, and relevant action button.

D. Test Interface (/practice/reading)
Create one realistic IELTS Reading test interface.
Include:
- Passage on the left.
- Questions on the right.
- Question navigation.
- Countdown timer.
- Answer input fields.
- Submit button.
Use one short sample passage and a few questions.
The interface should resemble a professional computer-based IELTS examination.
Do not build a complete examination engine yet. Focus on the visual experience and basic interactions.

E. Writing Practice (/practice/writing)
Create a simple IELTS Writing workspace.
Include:
- Task 1 and Task 2 selection.
- Writing prompt.
- Large text editor.
- Word counter.
- Submit button.
No AI assessment or backend integration is needed yet.

3. Functionality
Make the prototype interactive:
- Navigation should work.
- Buttons should navigate to their respective pages.
- Dashboard sections should display realistic sample data.
- Students should be able to enter answers in the Reading interface.
- Countdown timer should work.
- Word counter should update automatically.
- Include a simple demonstration sign-in experience if needed.
Use local mock data and frontend state.

4. Technical Requirements
- React.
- TypeScript.
- Tailwind CSS.
- Reusable components.
- Clean project structure.
- Responsive desktop and mobile layouts.

Do not install unnecessary dependencies.
Do not connect Supabase yet.
Do not implement authentication infrastructure.
Do not create complex backend logic.
Do not build AI scoring.
Do not generate hundreds of questions or tests.

Keep the architecture clean enough to support future backend integration.

5. Design Quality
Prioritize the student dashboard and actual learning experience.
The result should look like a real, early-stage EdTech SaaS product that could eventually compete with established IELTS preparation platforms.
Pay attention to:
- Consistent spacing.
- Typography hierarchy.
- Professional navigation.
- Clear information architecture.
- Useful empty states where necessary.
- Consistent buttons and components.
Avoid making every section a card. Use whitespace and visual hierarchy effectively.

Final Instruction
Build the complete initial frontend prototype in one pass.
Prioritize a coherent, realistic product experience over the number of features.
I want to be able to open the website, navigate between pages, explore the dashboard, and experience a sample IELTS Reading and Writing session.
Do not spend time implementing features that are not necessary to demonstrate the initial product.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/1de2a165-faaf-4637-b8fa-44319e0855ba).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
