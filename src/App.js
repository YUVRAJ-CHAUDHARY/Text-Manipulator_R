import React from 'react';
import TextManipulator from './components/TextManipulator';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <h1>Text Manipulator</h1>
        <p>Transform your text with powerful manipulation tools</p>
      </header>
      <main className="app-main">
        <TextManipulator />
      </main>
    </div>
  );
}

export default App;
