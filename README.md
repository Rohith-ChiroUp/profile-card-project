# Interactive Profile Card

A responsive, interactive profile card built with HTML, CSS, and JavaScript as an in-class exercise.

## Features

### HTML Structure
- Semantic HTML5 markup
- Profile card with image, name, title, and bio sections
- Input fields for dynamic updates
- Interactive buttons for various actions

### CSS Styling & Layout
- **Grid Layout**: Used for desktop view (image + info side by side)
- **Flexbox**: Used for vertical stacking and input section layout
- **Responsive Design**: Media queries for tablet (768px) and mobile (480px) breakpoints
- **Positioning**: Relative and absolute positioning for elements
- **Animations**: Fade-in and slide-in effects on load and interactions
- **Modern Design**: Gradient background, shadows, and smooth transitions

### JavaScript Interactivity
- **Variable Definition**: Stores profile name and title
- **Control Flow**: Input validation with conditionals
- **Array Methods**: 
  - Random hobby selection using `Math.random()`
  - Examples of `filter()`, `map()`, and `forEach()` in console
- **Closures**: Profile view counter that maintains state
- **Arrow Functions**: All event handlers use arrow function syntax
- **DOM Manipulation**: Dynamic updates to profile information
- **Event Listeners**: Click and keypress events

## How to Use

1. Open `index.html` in a web browser
2. Enter your name and/or title in the input fields
3. Click "Update Profile" or press Enter to update the card
4. Click "Show Random Hobby" to display a random interest
5. Click "Add View" to increment the profile view counter

## Responsive Breakpoints

- **Desktop (> 768px)**: Horizontal grid layout with image on left
- **Tablet (768px - 481px)**: Smaller grid layout
- **Mobile (≤ 480px)**: Vertical flexbox layout, centered content

## Concepts Demonstrated

### CSS
- CSS Grid for two-column layout
- Flexbox for vertical stacking and alignment
- Media queries for responsive design
- CSS animations and transitions
- Positioning (relative for parent containers)
- Modern styling with gradients and shadows

### JavaScript
- Variable declaration and scope
- Control flow with if/else statements
- Array methods (random selection, filter, map, forEach)
- Closures for maintaining state
- Arrow functions
- DOM manipulation
- Event handling
- Input validation and error handling

## Progressive vs Responsive Design

This project demonstrates **responsive design** by:
- Adapting layout to different screen sizes
- Maintaining full functionality across all devices
- Using CSS media queries to adjust styles

**Progressive enhancement** could be added by:
- Starting with basic HTML/CSS that works without JavaScript
- Adding JavaScript features as enhancement
- Using feature detection for advanced CSS features

## Extensions

Potential improvements:
- Add more CSS animations (hover effects, transitions)
- Implement local storage to persist profile data
- Add more interactive features (theme switcher, etc.)
- Include form validation styling
- Add accessibility features (ARIA labels, keyboard navigation)

## Files

- `index.html` - HTML structure
- `styles.css` - All CSS styles and responsive design
- `script.js` - JavaScript functionality and interactivity
- `README.md` - This file

## Browser Compatibility

Works in all modern browsers (Chrome, Firefox, Safari, Edge).

