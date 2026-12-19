const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public', 'public')));

let kb = {};
try {
  kb = JSON.parse(fs.readFileSync(path.join(__dirname, 'knowledge_base.json'), 'utf8'));
} catch(e) {
  console.log('Knowledge base not found, using empty');
}

function findAnswer(message) {
  const msg = message.toLowerCase();
  for (const category in kb) {
    for (const key in kb[category]) {
      if (msg.includes(key.toLowerCase())) {
        return kb[category][key];
      }
    }
  }
  if (msg.includes('hello') || msg.includes('hi')) return kb.greetings?.hello || 'Hello! How can I help you?';
  if (msg.includes('thank')) return "You're welcome! I'm happy to help.";
  if (msg.includes('bye')) return 'Goodbye! Have a great day.';
  return "Sorry, information on that is not available in the system. Please try asking about admission, registration, fees, examinations, library, ICT or student portal.";
}

app.post('/api/chat', (req, res) => {
  const message = req.body.message || '';
  const reply = findAnswer(message);
  console.log('User:', message, '| Bot:', reply);
  res.json({ reply });
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'public', 'index.html'));
});

app.listen(PORT, () => console.log('Server running on port ' + PORT));
