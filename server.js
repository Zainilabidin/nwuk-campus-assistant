const express = require('express');
const path = require('path');
const { MongoClient } = require('mongodb');
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname)));

const MONGO_URI = process.env.MONGO_URI || '';
let db = null;
let customQA = [];

// Connect to MongoDB
async function connectDB() {
  if (!MONGO_URI) { console.log('No MONGO_URI - using memory only'); return; }
  try {
    const client = new MongoClient(MONGO_URI);
    await client.connect();
    db = client.db('nwukdb');
    const docs = await db.collection('questions').find({}).toArray();
    customQA = docs.map(d => ({ question: d.question, answer: d.answer }));
    console.log('MongoDB connected! Loaded ' + customQA.length + ' Q&A');
  } catch(e) { console.log('MongoDB error:', e.message); }
}
connectDB();

const qa = {
  "admission": "Admission into Northwest University, Kano requires 5 O'Level credits including English and Mathematics, and a valid JAMB result. Visit the admission office or portal for application.",
  "registration": "To register: 1) Log in to the student portal 2) Pay school fees 3) Register your courses 4) Print your course form. Deadline is usually 2 weeks after resumption.",
  "school fees": "School fees vary by department. Check the student portal for your exact fees. Payment is online via the portal.",
  "exam timetable": "Exam timetable is released on the student portal and department notice boards 2 weeks before exams.",
  "library": "The University Library is open Monday to Friday 8am-6pm, Saturday 9am-2pm. Bring your student ID card.",
  "hostel": "Hostel accommodation is allocated on first-come basis. Apply via the student portal and pay hostel fees.",
  "student portal": "Student portal: Log in with your registration number and password. For password reset, visit ICT unit.",
  "computer science": "Computer Science department offers BSc Computer Science. Courses include Programming, Data Structures, Database, AI, and Software Engineering.",
  "result": "Results are published on the student portal after Senate approval. Check portal > Results.",
  "department": "NWUK has faculties including Science, Arts, Social Sciences, Education, and Management Sciences. Ask about a specific department.",
  "sannu": "Sannu! Barka da zuwa Northwest University, Kano. Me zan iya taimaka maka? You can ask in Hausa or English.",
  "hello": "Hello! Welcome to Northwest University, Kano Campus Assistant. How can I help you? Try: admission, registration, school fees, exam, library, hostel.",
  "hi": "Hi! How can I help you today?"
};

function findBestMatch(msg) {
  let lower = msg.toLowerCase();
  for (let item of customQA) {
    if (lower.includes(item.question) || item.question.includes(lower)) return item.answer;
  }
  let words = lower.split(/[^a-z0-9]+/).filter(w => w.length > 2);
  let bestKey = null; let bestScore = 0;
  for (let key of Object.keys(qa)) {
    let keyWords = key.split(' ');
    let score = 0;
    for (let w of words) {
      if (key.includes(w)) score++;
      for (let kw of keyWords) { if (kw.includes(w) || w.includes(kw)) score += 0.5; }
    }
    if (score > bestScore) { bestScore = score; bestKey = key; }
  }
  if (bestKey && bestScore > 0) return qa[bestKey];
  return "Sorry, I don't have that information yet. Try: admission, registration, school fees, exam timetable, library, hostel, department, result. Or visit the university admin block.";
}

app.get('/api/admin/list', (req, res) => { res.json({ default: Object.keys(qa).length, custom: customQA, db: db ? 'MongoDB Connected' : 'Memory Only' }); });
app.post('/api/admin/add', async (req, res) => {
  const { question, answer } = req.body;
  if (!question || !answer) return res.json({ message: 'Missing question or answer' });
  const item = { question: question.toLowerCase(), answer };
  customQA.push(item);
  if (db) { try { await db.collection('questions').insertOne(item); } catch(e){} }
  res.json({ message: 'Saved to MongoDB! Total custom: ' + customQA.length });
});
app.post('/api/chat', (req, res) => {
  const msg = req.body.message || '';
  res.json({ reply: findBestMatch(msg) });
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Server running on ' + PORT));
