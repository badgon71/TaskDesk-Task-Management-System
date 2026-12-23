# TaskDesk

A personal task board built with HTML, CSS and vanilla JavaScript. Organize tasks by status, filter by priority and track overall progress without a server or account.

## Run locally

Open `index.html` in a modern browser or launch it with Live Server in VS Code. No build step or dependencies are required.

## Try the board

1. Select **New task**, enter a title and choose a priority.
2. Move the task from **To do** to **In progress**, then **Done** using its status menu.
3. Watch the overall completion count change. Search by title or filter by priority to narrow the board.
4. Edit a task or select **Delete** and confirm removal.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Board, task form, progress meter and card template |
| `style.css` | Layout, colors and typography |
| `app.js` | Task operations, search, filtering and browser storage |

## Data storage

TaskDesk starts with four sample tasks. Changes are saved locally under `taskdesk-v1` when browser storage is available. Tasks do not sync across devices or browser profiles. Clearing site data removes saved changes.
