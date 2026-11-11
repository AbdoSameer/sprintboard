I built this project called SprintBoard, which is basically a task manager combined with a Pomodoro focus timer, using Vite and React 19.

Here is a quick breakdown of how I put it together:

State Management: I used useReducer paired with the Context API to manage all the tasks globally without messy prop drilling. For small local things like open modals or search inputs, regular useState did the trick.

The Global Timer: The timer runs globally in the background using a useEffect inside the Context. That means it keeps ticking even if you switch pages, and there's a little timer chip in the navbar to show it's active.

Smart Task Syncing: The timer automatically sets itself based on the selected task's estimated time (whether it's 10, 15, or 25 minutes). Once the timer hits zero, it automatically marks that task as completed and logs the time spent.

Data Persistence: I used lazy initialization for localStorage so tasks don't randomly disappear or get wiped out when you refresh the page.

Pages Included: There's a main task board, a task details view, the focus timer page, and a dynamic stats page where everything is calculated on the fly without extra states.