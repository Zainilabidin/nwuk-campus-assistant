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
app.get('/seed100', async (req, res) => {
  if (!db) return res.send('DB not connected');
  const data = [
["admission requirements","Choose Northwest University Kano as first choice in JAMB, have five O'Level credits including English and Mathematics in not more than two sittings, and meet the cut-off for your course."],
["how to apply admission","Apply through JAMB UTME or Direct Entry, choose NWU Kano as first choice, then register for Post-UTME screening on www.nwu.edu.ng when announced."],
["post utme form","Post-UTME screening form is announced on www.nwu.edu.ng. Register online on the Admission Portal and pay through the official payment invoice."],
["post utme fee","Post-UTME screening fee changes per session. Check the current announcement on www.nwu.edu.ng before paying."],
["jamb cut off mark","Cut-off is by programme. For 2026/2027 MBBS was 240, Law 230, Nursing and MLS 210, Computer Science and Cybersecurity 190, others from 150 to 180."],
["computer science cut off","Computer Science tolerable UTME score for 2026/2027 was 190."],
["medicine cut off","MBBS Medicine and Surgery tolerable UTME score for 2026/2027 was 240."],
["law cut off","Law tolerable UTME score for 2026/2027 was 230."],
["nursing cut off","Nursing Science tolerable UTME score for 2026/2027 was 210."],
["direct entry requirements","DE needs ND, NCE or IJMB plus five O'Level credits including English and Maths. CGPA 3.0 science, 3.5 arts, NCE 9 points, IJMB 7 science and 8 arts."],
["can i use two sittings","Yes, five O'Level credits in not more than two sittings is accepted for UTME and Direct Entry."],
["o level requirements","You need at least five credit passes including English Language and Mathematics, plus subjects relevant to your course."],
["change of institution","Do JAMB change of institution to Northwest University Kano as first choice before Post-UTME registration closes."],
["change of course","Change of course is through JAMB and the university admission office, subject to available space and meeting requirements."],
["check admission status","Check admission on JAMB CAPS and on the NWU Kano admission portal on www.nwu.edu.ng."],
["jamb caps","Login to JAMB e-Facility, open CAPS, check Admission Status and accept admission if offered."],
["admission letter","Print JAMB Admission Letter from JAMB CAPS after accepting admission. You will need it for screening."],
["ijmb admission","NWU Kano offers IJMB programme. Check IJMB link on www.nwu.edu.ng for current form and requirements."],
["part time programmes","Part-time programmes include International Studies, Islamic Studies, Economics, Accounting, Biology Education, Chemistry Education, Computer Science and ICT."],
["postgraduate admission","Postgraduate application is on www.nwu.edu.ng under Postgraduate. Check requirements for your programme there."],
["fresh students registration","Fresh students do central registration/documentation at DEAR with original documents and photocopies."],
["registration documents","Bring JAMB Admission Letter, original O'Level result, A'Level result for DE, Primary School Leaving Certificate, passport photographs and screening form."],
["screening documents","Come with originals and photocopies of all documents to the screening point."],
["student portal","Student portal is linked from www.nwu.edu.ng as MyPortlet. New students create account, returning students login."],
["new student account","Newly admitted students create new account on the registration portal linked from www.nwu.edu.ng."],
["returning student login","Returning students login to their account through the portal link on www.nwu.edu.ng."],
["portal login problem","If you have problem registering on portal, email ict@nwu.edu.ng."],
["forgot portal password","Use forgot password on portal or contact ICT at ict@nwu.edu.ng."],
["course registration","Register courses on student portal every semester after paying fees, then print course form for department signing."],
["add and drop courses","Add/drop is done on portal within the period announced by the university, with department approval."],
["how to pay school fees","Generate invoice on student portal and pay through official bank/payment channel on the invoice. Do not pay to personal account."],
["payment invoice","Generate payment invoice from portal before payment. Keep receipt for registration."],
["id card","Student ID card is processed after registration through the portal/registration unit."],
["matriculation","Matriculation is for fresh students after registration. Date is announced on www.nwu.edu.ng."],
["academic calendar","Academic Calendar is under Quick Links on www.nwu.edu.ng."],
["resumption date","Resumption date is in Academic Calendar on www.nwu.edu.ng. Check there for current session."],
["late registration","Late registration attracts penalty and deadline announced by management. Register early."],
["deferment of admission","Apply for deferment through your department and DEAR with admission letter and reason."],
["change department","Change of department is through department, faculty and DEAR, subject to CGPA and space."],
["where is northwest university kano","City Campus is at Kofar Nassarawa, Kano. Main Campus is along General Muhammadu Buhari Way, Kofar Ruwa, Kano."],
["city campus location","City Campus is located at Kofar Nassarawa, Kano."],
["main campus location","Main Campus is along General Muhammadu Buhari Way, Kofar Ruwa, Kano."],
["contact northwest university","Email contactus@nwu.edu.ng, call +234 9045292260, website www.nwu.edu.ng."],
["official website","Official website is www.nwu.edu.ng."],
["ict email","ICT support email is ict@nwu.edu.ng."],
["who owns northwest university kano","Northwest University Kano is a public university owned by Kano State Government."],
["when was northwest university established","Northwest University Kano was established in 2012 by Kano State Government."],
["former name yumsuk","Northwest University Kano was formerly known as Yusuf Maitama Sule University, Kano (YUMSUK)."],
["programmes offered","NWU Kano offers Undergraduate, Postgraduate and IJMB programmes. See Programmes on www.nwu.edu.ng."],
["faculties in northwest university","Programmes cover Humanities, Education, Science, Computing, Social and Management Sciences, Law, Basic Medical Sciences and Medicine."],
["does nwu offer computer science","Yes, B.Sc Computer Science is offered at Northwest University Kano."],
["does nwu offer cybersecurity","Yes, Cybersecurity is offered at Northwest University Kano."],
["does nwu offer medicine","Yes, MBBS Medicine and Surgery is offered."],
["does nwu offer law","Yes, Law is offered at Northwest University Kano."],
["does nwu offer nursing","Yes, Nursing Science is offered."],
["does nwu offer accounting","Yes, Accounting is offered, including part-time."],
["does nwu offer economics","Yes, Economics is offered, including part-time."],
["dear office","DEAR handles admission and registration documentation for fresh students."],
["hostel accommodation","Hostel application and allocation is announced by Student Affairs. Check notice board and portal for current process."],
["library opening hours","Library hours are displayed at library entrance and may change during exams."],
["lecture timetable","Lecture timetable is from your department and faculty notice board/portal."],
["check result","Check semester result on student portal after department releases it."],
["cgpa calculation","CGPA is total grade points divided by total credit units registered."],
["carry over course","Register carry-over course next session when it is offered and attend lectures/exam."],
["spill over","Spill-over students register outstanding courses through department and portal."],
["transcript","Apply for transcript through DEAR/Exams and Records after graduation with required fee."],
["statement of result","Statement of result is issued by DEAR after Senate approves final results."],
["clearance final year","Final year clearance is through department, library, bursary, hostel and DEAR."],
["nysc mobilization","NYSC mobilization list is through Student Affairs/DEAR after graduation and clearance."],
["student union sug","SUG represents students. Election and activities are announced by Student Affairs."],
["clinic medical centre","University clinic is on campus for student medical care with ID card."],
["sports","Sports activities are coordinated by Sports Unit/Student Affairs."],
["mosque on campus","There is mosque facility on campus for prayers."],
["cafeteria food","Cafeteria and food vendors are available around campus."],
["transport to campus","Main Campus is at Kofar Ruwa and City Campus at Kofar Nassarawa. Use public transport to those areas in Kano."],
["lost id card","Report lost ID to security/department and apply for replacement through registration unit."],
["ina jamiar northwest take","Northwest University Kano tana da City Campus a Kofar Nassarawa da Main Campus a Kofar Ruwa, Kano."],
["yaya zan yi admission","Ka zabi NWU Kano first choice a JAMB, ka yi Post-UTME screening a www.nwu.edu.ng."],
["kudin makaranta nawa","Duba Tuition and Fees a www.nwu.edu.ng ko portal dinka, domin kudi yana canzawa kowace shekara."],
["hostel akwai","Akwai hostel, amma allocation ta Student Affairs ce. Duba sanarwa a portal da notice board."],
["library ina take","Library tana cikin campus, ka zo da ID card dinka."],
["result dina","Duba result a student portal bayan department sun fitar."],
["portal baya aiki","Idan portal yana baka matsala, aika email zuwa ict@nwu.edu.ng."],
["sunan vc","Sunan Vice Chancellor na Northwest University Kano ita ce Prof Amina Salihi Bayero."],
["computer science akwai","Eh, akwai B.Sc Computer Science a Northwest University Kano."],
["hello","Hello, welcome to Northwest University Kano Campus Assistant. Ask me about admission, registration, hostel, fees or courses."],
["hi","Hi, welcome to NWU Kano Campus Assistant. How can I help you?"],
["assalamu alaikum","Wa alaikumus salam, welcome to Northwest University Kano Campus Assistant."],
["thank you","You are welcome. Ask me another question about NWU Kano."],
["nagode","Ba komai, kana iya tambaya game da admission, registration ko hostel."],
["who are you","I am Northwest University Kano Campus Assistant, built to answer student FAQs."],
["what can you do","I can answer questions on admission, cut-off marks, registration, portal, hostel, library, fees and courses."],
["help","Try asking: admission requirements, school fees, hostel accommodation, computer science cut off, or student portal."],
["bursary scholarship","Scholarship/bursary information is announced by Student Affairs and on www.nwu.edu.ng."],
["school email","Student/staff email login is linked from www.nwu.edu.ng under Email."],
["evoting","E-Voting link for student elections is on www.nwu.edu.ng when election is announced."]
  ];
  let added = 0;
  for (const [question, answer] of data) {
    const exists = await db.collection('questions').findOne({question});
    if (!exists) { await db.collection('questions').insertOne({question, answer}); added++; }
  }
  const docs = await db.collection('questions').find({}).toArray();
  customQA = docs.map(d => ({question:d.question, answer:d.answer}));
  res.send('Done! Added ' + added + ' new. Total custom: ' + customQA.length);
});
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
  for (let item of [...customQA].sort((a,b) => b.question.length - a.question.length)) {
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

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
function checkAdmin(req, res, next) {
  if (req.headers['x-admin-password'] === ADMIN_PASSWORD) return next();
  return res.status(401).json({ message: 'Unauthorized. Please login as admin.' });
}
app.post('/api/admin/login', (req, res) => {
  if (req.body.password === ADMIN_PASSWORD) return res.json({ success: true, message: 'Login successful' });
  return res.status(401).json({ success: false, message: 'Wrong password' });
});
app.get('/api/admin/list', checkAdmin ,(req, res) => { res.json({ default: Object.keys(qa).length, custom: customQA, db: db ? 'MongoDB Connected' : 'Memory Only' }); });
app.post('/api/admin/add', checkAdmin ,async (req, res) => {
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
