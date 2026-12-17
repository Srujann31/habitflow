# HabitFlow

A daily habit tracker that saves your routines in the browser. Check off a habit to update today’s progress, see your current streak and track total completions.

**[Open HabitFlow](https://srujann31.github.io/habitflow/)**

[![HabitFlow with two of three habits complete and a three-day streak](docs/preview.jpg)](https://srujann31.github.io/habitflow/)

## Try it

1. Type a habit and press **Enter** or select **Add Habit**.
2. Tick the checkbox to mark today complete. Untick it to undo the entry.
3. Reload the page. The same browser keeps your list and completion dates.

## How it works

[script.js](script.js) stores each habit’s name, ID and completion dates in `localStorage` under `habitflow_data`. The progress bar shows the percentage of habits completed today. Each streak counts consecutive dates back from today. The dashboard shows the longest **current** streak across all habits.

The date heading uses local time, while completion dates use UTC. Near midnight, those dates can differ. Clearing site data removes saved habits.

## Run locally

From the project folder, run `python -m http.server 8000 --bind 127.0.0.1` and open [localhost:8000](http://localhost:8000). The app uses plain HTML, CSS and JavaScript. Local and hosted copies have separate storage.
