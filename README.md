# Cinema seat picker

A seat picker for a cinema booking app, designed for phones. People can pick up to 6 seats, see the total as they go, and always tell a free seat from a sold one.

**Status:** the spec, design and tests are ready. The app is still the starter page.

## Run it

```
npm install
npm run dev
```

Then open http://localhost:5173. On Windows PowerShell, use `npm.cmd` if `npm` is blocked.

## What each file does

| File | What it does |
| --- | --- |
| `index.html` | The first page the browser opens. It has an empty box called root and a line that loads `main.jsx`. |
| `src/main.jsx` | Starts React and puts App inside the root box. |
| `src/App.jsx` | Holds what people see on the page, such as the heading and the button. |
| `src/index.css` | Turns Tailwind on and holds styles for the whole app, such as colours. |
| `src/App.css` | Holds styles for the parts inside `App.jsx`, such as the click button. |
| `package.json` | Lists the tools the project needs and the commands I can run, such as dev. |
| `vite.config.js` | Holds the settings for Vite, and adds React and Tailwind to it. |
| `.gitignore` | Tells Git which files to leave out, such as `node_modules`. |
| `docs` | Holds my spec, diagram, seat states and tests, so I know what to build before I write code. |

## Docs

- [Seat life cycle spec](docs/seat-life-cycle-spec.md)
- [State diagram](docs/seat-life-cycle.png)
- [Eight seat states](docs/seat-states.png)
- [Acceptance tests](docs/acceptance-tests.md)
