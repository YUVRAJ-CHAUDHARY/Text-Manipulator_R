import React, { useState, useEffect } from 'react';
import { textUtils } from '../utils/textUtils';
import { exportUtils } from '../utils/exportUtils';
import './TextManipulator.css';

const TextManipulator = () => {
  const [text, setText] = useState('');
  const [wordCount, setWordCount] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [charCountNoSpaces, setCharCountNoSpaces] = useState(0);

  // Update counts whenever text changes
  useEffect(() => {
    setWordCount(textUtils.getWordCount(text));
    setCharCount(text.length);
    setCharCountNoSpaces(text.replace(/\s/g, '').length);
  }, [text]);

  const handleTextChange = (e) => {
    setText(e.target.value);
  };

  const handleManipulation = (operation) => {
    const manipulatedText = textUtils[operation](text);
    setText(manipulatedText);
  };

  const handleExport = (format) => {
    exportUtils[format](text, 'manipulated-text');
  };

  const clearText = () => {
    setText('');
  };

  return (
    <div className="text-manipulator">
      <div className="text-area-container">
        <div className="text-area-header">
          <h2>Text Input</h2>
          <div className="text-stats">
            <span className="stat-item">
              <strong>Words:</strong> {wordCount}
            </span>
            <span className="stat-item">
              <strong>Characters:</strong> {charCount}
            </span>
            <span className="stat-item">
              <strong>Characters (no spaces):</strong> {charCountNoSpaces}
            </span>
          </div>
        </div>
        
        <textarea
          className="text-input"
          value={text}
          onChange={handleTextChange}
          placeholder="Type or paste your text here..."
          rows="10"
        />
      </div>

      <div className="controls-section">
        <div className="manipulation-buttons">
          <h3>Text Manipulations</h3>
          <div className="button-grid">
            <button 
              className="manipulation-btn uppercase"
              onClick={() => handleManipulation('toUpperCase')}
              disabled={!text.trim()}
            >
              UPPERCASE
            </button>
            
            <button 
              className="manipulation-btn lowercase"
              onClick={() => handleManipulation('toLowerCase')}
              disabled={!text.trim()}
            >
              lowercase
            </button>
            
            <button 
              className="manipulation-btn capitalize"
              onClick={() => handleManipulation('capitalizeWords')}
              disabled={!text.trim()}
            >
              Capitalize Each Word
            </button>
            
            <button 
              className="manipulation-btn sentence-case"
              onClick={() => handleManipulation('sentenceCase')}
              disabled={!text.trim()}
            >
              Sentence case
            </button>
            
            <button 
              className="manipulation-btn remove-spaces"
              onClick={() => handleManipulation('removeExtraSpaces')}
              disabled={!text.trim()}
            >
              Remove Extra Spaces
            </button>
            
            <button 
              className="manipulation-btn reverse"
              onClick={() => handleManipulation('reverseText')}
              disabled={!text.trim()}
            >
              Reverse Text
            </button>
            
            <button 
              className="manipulation-btn remove-lines"
              onClick={() => handleManipulation('removeLineBreaks')}
              disabled={!text.trim()}
            >
              Remove Line Breaks
            </button>
            
            <button 
              className="manipulation-btn sort-lines"
              onClick={() => handleManipulation('sortLines')}
              disabled={!text.trim()}
            >
              Sort Lines
            </button>
          </div>
        </div>

        <div className="export-section">
          <h3>Export Options</h3>
          <div className="export-buttons">
            <button 
              className="export-btn txt"
              onClick={() => handleExport('exportTxt')}
              disabled={!text.trim()}
            >
              Download as TXT
            </button>
            
            <button 
              className="export-btn pdf"
              onClick={() => handleExport('exportPdf')}
              disabled={!text.trim()}
            >
              Download as PDF
            </button>
          </div>
        </div>

        <div className="utility-buttons">
          <button 
            className="utility-btn clear"
            onClick={clearText}
            disabled={!text.trim()}
          >
            Clear Text
          </button>
          
          <button 
            className="utility-btn copy"
            onClick={() => navigator.clipboard.writeText(text)}
            disabled={!text.trim()}
          >
            Copy to Clipboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default TextManipulator;
