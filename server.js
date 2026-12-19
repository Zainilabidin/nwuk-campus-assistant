const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(express.static(__dirname));

let kb = {};
try { kb = JSON.parse(fs.readFileSync(path.join(__dirname, 'knowledge_base.json'), 'utf8')); } catch(e) {}

function clean(text) {
  return text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
}

function findAnswer(message) {
  const msg = clean(message);
  if (!msg) return "Please type your question.";
  // 1. Exact phrase match - best
  let best = null;
  let bestScore = 0;
  for (const category in kb) {
    for (const key in kb[category]) {
      const k = clean(key);
      if (msg.includes(k)) {
        const score = k.split(' ').length * 10 + k.length;
        if (score > bestScore) { bestScore = score; best = kb[category][key]; }
      }
    }
  }
  if (best) return best;
  // 2. Word overlap match - smarter
  const msgWords = msg.split(' ');
  for (const category in kb) {
    for (const key in kb[category]) {
      const keyWords = clean(key).split(' ');
      const matched = keyWords.filter(w => msgWords.includes(w)).length;
      if (matched > 0 && matched === keyWords.length) return kb[category][key];
    }
  }
  // 3. Single keyword fallback
  if (msg.includes('hello') || msg.includes('hi') || msg.includes('sannu') || msg.includes('kwana')) return kb.greetings?.hello || 'Hello! How can I help you?';
  if (msg.includes('thank')) return "You're welcome! I'm happy to help.";
  if (msg.includes('bye') || msg.includes('sai')) return 'Goodbye! Have a great day.';
  if (msg.includes('fee') || msg.includes('payment') || msg.includes('pay')) return kb.fees?.['school fees'] || 'Please check official fee information.';
  if (msg.includes('register') || msg.includes('registration')) return kb.registration?.registration;
  if (msg.includes('admission') || msg.includes('admit') || msg.includes('jamb')) return kb.admission?.admission;
  if (msg.includes('exam') || msg.includes('test')) return kb.examination?.exam;
  if (msg.includes('result')) return kb.examination?.result;
  if (msg.includes('library') || msg.includes('book')) return kb.student_services?.library;
  if (msg.includes('portal')) return kb.student_services?.['student portal'];
  if (msg.includes('hostel') || msg.includes('accommodation')) return kb.student_services?.hostel;
  if (msg.includes('department') || msg.includes('faculty') || msg.includes('course')) return kb.academics?.department;

  return "Sorry, information on that is not available in the system. Please try asking about admission, registration, fees, examinations, library, ICT, departments, hostel or student portal. You can also try simpler words, e.g. 'admission' or 'school fees'.";
}

app.post('/api/chat', (req, res) => {
  res.json({ reply: findAnswer(req.body.message || '') });
});
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});
app.listen(PORT, () => console.log('Server running on port ' + PORT));
