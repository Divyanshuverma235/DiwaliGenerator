import React, { useState } from 'react';

// --- GENERATION LOGIC ---

/**
 * A simple function to generate a Diwali greeting based on a prompt.
 * This mimics the "AI" behavior using string manipulation and simple rules.
 * @param {string} prompt The user's text input (e.g., "for my friend, Jay").
 * @returns {string} The generated Diwali greeting.
 */
const generateGreeting = (prompt) => {
  // 1. Normalize the prompt for easier keyword matching
  const lowerPrompt = prompt.toLowerCase();

  // 2. Identify a recipient's name (basic pattern matching)
  // Look for keywords like 'for', 'to', 'dear', or 'friend' followed by a name.
  let recipient = 'you'; // Default recipient
  const nameMatch = lowerPrompt.match(/(?:for|to|dear|friend of|about)\s+([\w\s,]+)/i);

  if (nameMatch && nameMatch[1].trim() !== '') {
    // Take the matched group, trim it, and capitalize the first letter (simple)
    // For the simple example "hey jay, happy diwali..." the input might be "for jay"
    const name = nameMatch[1].trim().split(' ')[0]; // Just take the first word as the name
    recipient = name.charAt(0).toUpperCase() + name.slice(1);
  } else if (lowerPrompt.includes('family')) {
    recipient = 'The Family';
  } else if (lowerPrompt.includes('boss') || lowerPrompt.includes('colleague')) {
    recipient = 'Dear Colleague';
  }
  
  // 3. Select a core template based on intent/length/keywords (very basic)
  let template;
  if (lowerPrompt.includes('formal') || lowerPrompt.includes('boss')) {
    template = `May the divine light of Diwali bring prosperity and happiness to **${recipient}** and your loved ones. Have a joyous and safe celebration!`;
  } else {
    // Informal/Friendly template
    template = `Hey **${recipient}**, Happy Diwali! I hope you enjoy the festival of lights with your family and friends. Have a wonderful time!`;
  }
  
  // 4. Clean up and return
  // The 'o' example "hey jay, happy diwali, i hope you enjoy with family" is very close
  // to the second template with 'you' replaced by 'Jay'.

  return template.replace(/\*\*(.*?)\*\*/g, (match, p1) => p1); // Replace the bold markers for plain text output
};

// --- REACT COMPONENT ---

const DiwaliGenerator = () => {
  const [prompt, setPrompt] = useState('');
  const [greeting, setGreeting] = useState('');

  const handleGenerate = () => {
    if (prompt.trim() === '') {
      setGreeting('Please enter a prompt to generate a greeting.');
      return;
    }
    const generated = generateGreeting(prompt);
    setGreeting(generated);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: 'auto', fontFamily: 'Arial, sans-serif' }}>
      <h2>🪔 Simple AI Diwali Greeting Generator</h2>
      
      {/* Input Section */}
      <div style={{ marginBottom: '15px' }}>
        <label htmlFor="promptInput" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
          i: Enter your text prompt (e.g., "for my friend Jay, keep it casual")
        </label>
        <input
          id="promptInput"
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Enter prompt here..."
          style={{ width: '100%', padding: '10px', boxSizing: 'border-box', border: '1px solid #ccc', borderRadius: '4px' }}
        />
      </div>
      
      {/* Generate Button */}
      <button 
        onClick={handleGenerate} 
        style={{ 
          padding: '10px 20px', 
          backgroundColor: '#FF9933', 
          color: 'white', 
          border: 'none', 
          borderRadius: '4px', 
          cursor: 'pointer',
          fontWeight: 'bold'
        }}
      >
        Generate Greeting
      </button>

      <hr style={{ margin: '20px 0', borderColor: '#eee' }} />

      {/* Output Section */}
      <div style={{ marginTop: '20px', border: '1px solid #ddd', padding: '15px', borderRadius: '4px', backgroundColor: '#f9f9f9' }}>
        <h3 style={{ marginTop: '0', color: '#0066cc' }}>o: Generated Greeting</h3>
        <p style={{ whiteSpace: 'pre-wrap', fontSize: '1.1em', color: '#333' }}>
          {greeting || 'Your personalized Diwali greeting will appear here.'}
        </p>
      </div>
    </div>
  );
};

export default DiwaliGenerator;