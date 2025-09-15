export const textUtils = {
  // Convert text to uppercase
  toUpperCase: (text) => {
    return text.toUpperCase();
  },

  // Convert text to lowercase
  toLowerCase: (text) => {
    return text.toLowerCase();
  },

  // Capitalize each word
  capitalizeWords: (text) => {
    return text.replace(/\b\w/g, (char) => char.toUpperCase());
  },

  // Convert to sentence case (first letter of each sentence capitalized)
  sentenceCase: (text) => {
    return text
      .toLowerCase()
      .split(/[.!?]+/)
      .map(sentence => sentence.trim())
      .filter(sentence => sentence.length > 0)
      .map(sentence => sentence.charAt(0).toUpperCase() + sentence.slice(1))
      .join('. ') + (text.trim().endsWith('.') ? '' : '.');
  },

  // Remove extra spaces
  removeExtraSpaces: (text) => {
    return text.replace(/\s+/g, ' ').trim();
  },

  // Reverse text
  reverseText: (text) => {
    return text.split('').reverse().join('');
  },

  // Remove line breaks
  removeLineBreaks: (text) => {
    return text.replace(/[\r\n]+/g, ' ');
  },

  // Sort lines alphabetically
  sortLines: (text) => {
    return text
      .split('\n')
      .filter(line => line.trim().length > 0)
      .sort()
      .join('\n');
  },

  // Get word count
  getWordCount: (text) => {
    if (!text.trim()) return 0;
    return text.trim().split(/\s+/).length;
  },

  // Get character count (including spaces)
  getCharCount: (text) => {
    return text.length;
  },

  // Get character count (excluding spaces)
  getCharCountNoSpaces: (text) => {
    return text.replace(/\s/g, '').length;
  },

  // Convert to title case (first letter of each word capitalized, except articles, prepositions, etc.)
  titleCase: (text) => {
    const smallWords = ['a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'if', 'in', 'nor', 'of', 'on', 'or', 'so', 'the', 'to', 'up', 'yet'];
    
    return text
      .toLowerCase()
      .split(' ')
      .map((word, index, array) => {
        if (index === 0 || index === array.length - 1 || !smallWords.includes(word)) {
          return word.charAt(0).toUpperCase() + word.slice(1);
        }
        return word;
      })
      .join(' ');
  },

  // Convert to alternating case
  alternatingCase: (text) => {
    return text
      .split('')
      .map((char, index) => 
        index % 2 === 0 ? char.toLowerCase() : char.toUpperCase()
      )
      .join('');
  },

  // Convert to camelCase
  toCamelCase: (text) => {
    return text
      .toLowerCase()
      .replace(/[^a-zA-Z0-9]+(.)/g, (match, char) => char.toUpperCase());
  },

  // Convert to snake_case
  toSnakeCase: (text) => {
    return text
      .replace(/\W+/g, ' ')
      .split(/ |\B(?=[A-Z])/)
      .map(word => word.toLowerCase())
      .join('_');
  },

  // Convert to kebab-case
  toKebabCase: (text) => {
    return text
      .replace(/\W+/g, ' ')
      .split(/ |\B(?=[A-Z])/)
      .map(word => word.toLowerCase())
      .join('-');
  },

  // Remove all punctuation
  removePunctuation: (text) => {
    return text.replace(/[^\w\s]/g, '');
  },

  // Remove all numbers
  removeNumbers: (text) => {
    return text.replace(/\d/g, '');
  },

  // Remove all special characters
  removeSpecialChars: (text) => {
    return text.replace(/[^a-zA-Z0-9\s]/g, '');
  },

  // Extract only numbers
  extractNumbers: (text) => {
    return text.replace(/\D/g, '');
  },

  // Extract only letters
  extractLetters: (text) => {
    return text.replace(/[^a-zA-Z]/g, '');
  },

  // Add line numbers
  addLineNumbers: (text) => {
    return text
      .split('\n')
      .map((line, index) => `${index + 1}. ${line}`)
      .join('\n');
  },

  // Remove line numbers
  removeLineNumbers: (text) => {
    return text.replace(/^\d+\.\s*/gm, '');
  },

  // Duplicate text
  duplicateText: (text) => {
    return text + '\n' + text;
  },

  // Reverse words order
  reverseWords: (text) => {
    return text
      .split(' ')
      .reverse()
      .join(' ');
  },

  // Shuffle words
  shuffleWords: (text) => {
    const words = text.split(' ');
    for (let i = words.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [words[i], words[j]] = [words[j], words[i]];
    }
    return words.join(' ');
  }
};
