# Cinema seat picker

A seat picker for a cinema booking app, designed for phones. People can pick up to 6 seats, see the total as they go, and always tell a free seat from a sold one.

**Status:** tapping a seat picks it, and tapping it again undoes that. The bar shows the picked seats and the total, and a seventh seat shows the limit message. The arrow keys move between seats, and Pay finishes a practice booking without taking any money.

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
| `src/App.jsx` | Holds what people see on the page: the film name, the seats and the bar with the total. |
| `src/seats.js` | Holds the lists the page is drawn from: price tiers, sold seats and picked seats. |
| `src/Seat.jsx` | Draws one seat as free, picked or sold. |
| `src/icons.jsx` | Holds the drawings, such as the tick, the cross and the rain. |
| `src/index.css` | Turns Tailwind on and holds my design's variables, such as colours and sizes. |
| `src/App.css` | Holds styles for each part of the page, such as the seats and the bar. |
| `package.json` | Lists the tools the project needs and the commands I can run, such as dev. |
| `vite.config.js` | Holds the settings for Vite, and adds React and Tailwind to it. |
| `.gitignore` | Tells Git which files to leave out, such as `node_modules`. |
| `docs` | Holds my spec, diagram, seat states and tests, so I know what to build before I write code. |

## Docs

- [Seat life cycle spec](docs/seat-life-cycle-spec.md)
- [State diagram](docs/seat-life-cycle.png)
- [Eight seat states](docs/seat-states.png)
- [Acceptance tests](docs/acceptance-tests.md)
