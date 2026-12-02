# Calculator

A simple, responsive calculator built with HTML, CSS, and JavaScript.

## Features

- Addition, subtraction, multiplication, and division
- Decimal number support
- Chained calculations
- Division-by-zero error handling
- Automatic display sizing for longer calculations
- Keyboard input support
- Responsive layout with button hover effects

## Getting Started

Open `index.html` in a web browser to use the calculator. No installation or build step is required.

You can also run it with a simple local server:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Controls

### Mouse

Click the calculator buttons to enter numbers and operations.

### Keyboard

| Key | Action |
| --- | --- |
| `0-9` | Enter numbers |
| `.` | Enter a decimal point |
| `+`, `-`, `*`, `/` | Choose an operator |
| `Enter` or `=` | Calculate the result |
| `Backspace` | Remove the last digit |
| `Escape` or `C` | Clear the calculator |

## Project Structure

- `index.html` - Calculator layout and page structure
- `style.css` - Colors, sizing, grid layout, and hover states
- `script.js` - Calculator logic and mouse/keyboard event handling
