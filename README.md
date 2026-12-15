# AlgoFlow · static frontend

Extract the ZIP into an empty folder. Keep the fonts and locales folders next to index.html. You can open index.html directly in a modern browser. The app uses HTML, CSS and JavaScript and has no backend, API keys, database or build step.

## Deploy to Vercel

From the extracted folder containing index.html and vercel.json, run the following command in a terminal with Node.js and npm installed.

```sh
npx vercel@latest --prod
```

Sign in if prompted. Choose your Vercel account and create a new project. Use the current directory as the project root. Vercel prints the deployment URL when it finishes.

You can also put the extracted files at the root of a Git repository and import the repository at [Vercel New Project](https://vercel.com/new). Select **Other** for the framework. Leave the install and build commands empty. The output directory is `.`. No environment variables are required.

Check the deployed page by opening `/#/binary-search/2`, refreshing, and going to the next step. Lesson links use URL fragments, so no server rewrite is required.

## Using the app

- Use the left and right arrow keys to step through a lesson. Use Ctrl+K or Command+K to search.
- The globe changes the course language. The theme button switches between light and dark.
- Open the menu on a phone to see the course and study tools.
- Progress, recent lessons and preferences stay in local storage for this browser and origin. A new deployment domain or a different device has its own history.
- Practice has 14 questions. Challenges has four interactive exercises. The additional exercises and progress descriptions are in English.

## Editing

- `index.html` defines the layout and loads the local files.
- `player.js` controls the toolbar, lesson tree, keyboard actions, step navigation and routing.
- `study.js` contains the quizzes, challenges, review notes and progress panel. Edit the questions and puzzles arrays here.
- `theme.css` is the AlgoFlow visual layer. Change its light and dark color tokens to retheme the app.
- `study.css` styles the study panels and mobile menu.
- `course.js` and `course.css` contain the adapted browser bundle and styles for lesson content, diagrams, cards, search and language controls. They are compiled assets, not the author's original development repository.
- `locales/` holds 20 additional course languages. English is in the main bundle.
- `fonts/` includes Inter and JetBrains Mono plus their OFL notices.

## Credit

This edition reuses course materials, visualizations, styles and browser components from [Algo Lab](https://byte-sized-algorithms.vercel.app/) by [Dilum Sanjaya](https://x.com/DilumSanjaya). The original creator credit remains visible. No redistribution license for those materials was verified. Confirm permission before publishing them publicly.

[Static build settings](https://vercel.com/docs/builds/configure-a-build) · [Vercel CLI](https://vercel.com/docs/cli/deploy)
