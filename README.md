# Synthetic Ecology - Design Nature from the DNA Up

A single-page landing website featuring an interactive ecosystem designer and species interaction simulator. Build self-sustaining digital ecosystems with programmable species, environmental controls, and evolutionary dynamics.

## Features

- **Ecosystem Designer**: Interactive canvas where you can add, drag, and position flora and fauna species
  - Add flora (plant species) and fauna (animal species) with a single click
  - Drag and drop species to reposition them within the ecosystem
  - Double-click to remove species
  - Reset button to clear the entire canvas

- **Species Interaction Simulator**: Real-time animated simulation of species interactions
  - Dynamic species movement and behavior
  - Visual interaction lines showing relationships between species
  - Real-time statistics tracking (species count, interactions, generation)
  - Energy-based ecosystem dynamics
  - Reproduction and evolution mechanics
  - Natural selection and species lifecycle simulation

- **Modern UI/UX**: 
  - Responsive design that works on all devices
  - Beautiful gradient backgrounds and color schemes
  - Smooth animations and transitions
  - Interactive hover effects
  - Custom SVG logo and icons

- **Feature Showcase Section**: Highlights key capabilities including:
  - Species Trait Programming
  - Environmental Parameter Control
  - Evolution Simulation

## Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Custom styling with CSS variables, animations, and responsive design
- **JavaScript (ES6+)**: Interactive functionality and ecosystem simulation logic
- **Bootstrap 5.3.0**: Responsive grid system and utility classes
- **SVG**: Custom vector graphics for logos and icons

## Project Overview

Synthetic Ecology is a demonstration website that showcases an interactive ecosystem design tool. The project combines modern web technologies to create an engaging user experience where visitors can:

1. Design custom ecosystems by adding and positioning different species
2. Observe real-time simulations of species interactions, evolution, and ecosystem dynamics
3. Learn about synthetic biology concepts through interactive visualizations

The website serves as both a portfolio piece and an educational tool, demonstrating how digital interfaces can make complex biological concepts accessible and engaging.

## Project Structure

```
Synthetic Ecology/
│
├── index.html          # Main HTML file with page structure
├── styles.css          # Custom CSS styles and animations
├── script.js           # JavaScript for ecosystem designer and simulator
├── favicon.svg         # Website favicon
└── README.md          # Project documentation
```

### File Descriptions

- **index.html**: Contains the complete page structure including header, hero section, features, simulator, and footer
- **styles.css**: Defines all styling including color variables, animations, responsive breakpoints, and component styles
- **script.js**: Implements two main classes:
  - `EcosystemDesigner`: Handles the interactive canvas for adding and managing species
  - `SpeciesInteractionSimulator`: Manages the animated simulation with species interactions and evolution
- **favicon.svg**: SVG icon displayed in browser tabs

## Setup Instructions

### Prerequisites

No special prerequisites required! This is a static website that runs entirely in the browser.

### Installation

1. **Clone or Download** the project files to your local machine

2. **Open the Website**
   
   **Option 1: Direct File Opening**
   - Simply double-click `index.html` to open it in your default web browser
   
   **Option 2: Using a Local Server (Recommended)**
   
   Using Python (if installed):
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   ```
   
   Using Node.js (if installed):
   ```bash
   npx http-server
   ```
   
   Then open `http://localhost:8000` in your browser.

3. **No Build Process Required**
   - All dependencies (Bootstrap) are loaded via CDN
   - No package installation or build steps needed
   - Works immediately after opening

### Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Any modern browser with JavaScript enabled

## Intended Use

This project is designed for:

- **Demo and Portfolio Purposes**: Showcase web development skills and interactive design capabilities
- **Educational Use**: Demonstrate concepts of synthetic biology, ecosystems, and evolution in an accessible format
- **Personal Projects**: Use as a starting point for learning web development or as a template for similar interactive projects
- **Instructional Examples**: Reference for students learning HTML, CSS, and JavaScript

### Use Cases

- Web development portfolio demonstrations
- Educational presentations about ecosystems and biology
- Learning resource for interactive web development
- Template for creating similar single-page applications
- Showcase of modern CSS animations and JavaScript interactivity

---

# 📄 License

**License for RiverTheme**

RiverTheme makes this project available for demo, instructional, and personal use. You can ask for or buy a license from [RiverTheme.com](https://RiverTheme.com) if you want a pro website, sophisticated features, or expert setup and assistance. A Pro license is needed for production deployments, customizations, and commercial use.

---

Developed by [RiverTheme](https://rivertheme.com/)

© 2025 Synthetic Ecology