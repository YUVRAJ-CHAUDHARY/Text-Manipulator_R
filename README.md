# Text Manipulator

A powerful React-based web application for text manipulation and transformation. Built with modern React hooks and clean CSS styling.

## Features

### Text Manipulations
- **UPPERCASE** - Convert text to uppercase
- **lowercase** - Convert text to lowercase  
- **Capitalize Each Word** - Capitalize the first letter of each word
- **Sentence case** - Capitalize the first letter of each sentence
- **Remove Extra Spaces** - Clean up multiple spaces
- **Reverse Text** - Reverse the entire text
- **Remove Line Breaks** - Convert line breaks to spaces
- **Sort Lines** - Sort lines alphabetically

### Statistics
- Real-time word count
- Character count (including spaces)
- Character count (excluding spaces)

### Export Options
- **Download as TXT** - Export text as a plain text file
- **Download as PDF** - Export text as a PDF document

### Utility Functions
- **Clear Text** - Clear the text input area
- **Copy to Clipboard** - Copy text to system clipboard

## Installation

1. Navigate to the project directory:
   ```bash
   cd reacttext
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Build for Production

```bash
npm run build
```

This builds the app for production to the `build` folder.

## Technologies Used

- **React 18** - Modern React with hooks
- **CSS3** - Custom styling with responsive design
- **jsPDF** - PDF generation
- **Modern JavaScript** - ES6+ features

## Project Structure

```
src/
├── components/
│   ├── TextManipulator.js      # Main component
│   └── TextManipulator.css     # Component styles
├── utils/
│   ├── textUtils.js            # Text manipulation functions
│   └── exportUtils.js          # Export functionality
├── App.js                      # Root component
├── App.css                     # App styles
├── index.js                    # Entry point
└── index.css                   # Global styles
```

## Usage

1. **Input Text**: Type or paste your text in the text area
2. **View Statistics**: See real-time word and character counts
3. **Manipulate Text**: Use the various buttons to transform your text
4. **Export**: Download your manipulated text as TXT or PDF
5. **Utilities**: Clear text or copy to clipboard

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this project for personal or commercial purposes.
