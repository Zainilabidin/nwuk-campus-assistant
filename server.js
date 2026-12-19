const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(express.static(__dirname));

let kb = {};
try { kb = JSON.parse(fs.readFileSync(path.join(__dirname, 'knowledge_base.json'), 'utf8')); } catch(e) {}

function findAnswer(message) {
  const msg = message.toLowerCase();
  for (const category in kb) {
    for (const key in kb[category]) {
      if (msg.includes(key.toLowerCase())) return kb[category][key];
    }
  }
  if (msg.includes('hello') || msg.includes('hi')) return kb.greetings?.hello || 'Hello! How can I help you?';
  if (msg.includes('thank')) return "You're welcome! I'm happy to help.";
  if (msg.includes('bye')) return 'Goodbye! Have a great day.';
  return "Sorry, information on that is not available in the system. Please try asking about admission, registration, fees, examinations, library, ICT or student portal.";
}
app.post('/api/chat', (req, res) => {
  res.json({ reply: findAnswer(req.body.message || '') });
});
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});
app.listen(PORT, () => console.log('Server running on port ' + PORT));
