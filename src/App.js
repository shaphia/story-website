import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import StoryList from './components/StoryList';
import StoryDetail from './components/StoryDetail';

function App() {
  return (
    <Router>
      <div className="App">
        <div className="container">
          <header className="header">
            <h1>Story Collection</h1>
            <p>Discover amazing tales from talented authors</p>
          </header>
          
          <Routes>
            <Route path="/" element={<StoryList />} />
            <Route path="/story/:id" element={<StoryDetail />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;

