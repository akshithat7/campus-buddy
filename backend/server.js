 const express = require('express');
const cors = require('cors');
require('dotenv').config();
const Groq = require('groq-sdk');

const app = express();
app.use(cors());
app.use(express.json());

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const collegeData = `
ANURAG UNIVERSITY - CAMPUS BUDDY DATA
Location: Venkatapur, Ghatkesar, Medchal District, Hyderabad

=== CAMPUS MAP & LOCATIONS ===
CENTRAL ACADEMIC ZONE:
- Main Academic Block (Large White Building) - center of campus
- Administrative Office - main academic zone
- Director/Principal Office - main academic zone
- Examination Branch - main academic zone
- Department Classrooms - main academic zone
- Computer Labs - main academic zone
- Electronics & Mechanical Labs - main academic zone
- Faculty Cabins - main academic zone
- Seminar Halls - main academic zone

LEFT SIDE - EVENT & AUDITORIUM:
- Indoor Auditorium - Red Roof Building on left side
- Cultural Event Hall - left side
- Technical Fest Venue - left side
- Workshop & Conference Space - left side

FRONT SIDE:
- Main Entrance Gate - front of campus
- Security Checkpoint - at entrance
- Parking Area for Students & Faculty

SOUTH SIDE:
- Lake/Water Body - beautiful view on south side
- Curved Main Road - along south side

BLOCK LOCATIONS:
- Block A: Main largest academic block - center of campus
- Block B: Left area near football ground
- Block D: CSE main block. Rooms: D-103, D-107, D-203, D-206, D-301, D-302, D-304, D-307, D-308, D-309, D-310, D-311, D-313, D-402, D-405, D-408, D-411, D-412, D-414, D-502, D-505, D-506, D-510, D-511, D-513
- Block H: Near D block. Rooms: H-110, H-111, H-202, H-203, H-204, H-206, H-211, H-212, H-214, H-302, H-303, H-304, H-305, H-306, H-310, H-311, H-314, H-715
- Lyons Block: Center between H and A block
- Block F: Right side of campus
- Block T: Far right of campus
- MPP: Left entrance area
- Cricket Ground: Far right of campus
- Football Ground: Bottom left of campus
- ECS Lab: Located in A-314

=== CSE-A TIMETABLE (Room D-304) ===
Monday: Joy of Engineering-II (9:00-10:50), Lunch (11:45-12:25), Joy of Engineering-II TUT (12:25-2:15)
Tuesday: EC (9:00-9:55), ODEVC (9:55-10:50), LIB (10:50-11:45), DS in D-302 (12:25-1:20), BEEE in D-302 (1:20-2:15), EC LAB (2:15-4:05)
Wednesday: ODEVC (9:00-9:55), BEEE (9:55-10:50), DS (10:50-11:45), EC (12:25-1:20), BEEE (1:20-2:15), SPORTS (3:10-4:05)
Thursday: BEEE LAB (9:00-9:55), DS (9:55-10:50), ODEVC (10:50-11:45), EC (12:25-1:20), ECS LAB (1:20-3:10)
Friday: DS (9:00-9:55), ODEVC (9:55-10:50), EC (10:50-11:45), DS LAB in D-512 (12:25-2:15)

CSE-A Faculty:
- ODE&VC: Dr. G. Ranjith Kumar
- DS: Mrs. A. Durga Bharani
- EC: Dr. R. Kishore
- ECS Lab: Dr. G. Kishore Kumar & Ch. Srinivas Rao
- BEEE: Dr. A. Ajitha

=== SUBJECTS (1st Year) ===
- ODE&VC: Ordinary Differential Equations & Vector Calculus
- DS: Data Structures
- EC: Engineering Chemistry
- BEEE: Basic Electrical & Electronics Engineering
- ECS Lab: Engineering Chemistry & Science Lab
- EELS: English & Employability Life Skills
- EP: Engineering Physics
- Joy of Engineering-II: Activity based learning
- GAI: Generative AI
- SFDS: Statistical Foundations of Data Science
- Linux Programming

=== BUS ROUTES ===
- Bus 53: Hyderabad city to Anurag University
- Bus 64: Hyderabad city to Anurag University
- Buses depart around 7:30-8:00 AM
- Return buses after 4:05 PM

=== ACADEMIC SCHEDULE ===
- College hours: 9:00 AM to 4:05 PM
- Lunch break: 11:45 AM to 12:25 PM
- Library period: Free period for self study
- Sports period: Physical activity

=== BRANCHES (1st Year) ===
- CSE - Sections A to Q
- ECE - Sections A to F
- AI - Sections A to F
- AIML - Sections A to K
- IT - Sections A to C
- CSE(DS) Data Science - Sections A to D
- CSE(CS) Cyber Security - Sections A to C
- EEE - Sections A, B
- Civil - Sections A, B
- Mechanical - Sections A, B

=== RULES & REGULATIONS ===
- Attendance: Minimum 75% required
- ID card: Mandatory at all times
- Dress code: Formal dress on working days
- No ragging: Strictly enforced
- Mobile phones: Not allowed in classrooms

=== COLLEGE INFO ===
- University: Anurag University, Hyderabad
- Location: Venkatapur, Ghatkesar, Medchal District
- Website: www.anurag.edu.in
`;

app.post('/ask', async (req, res) => {
    const { question, context } = req.body;

    if (!question) {
        return res.status(400).json({ error: "Question is required" });
    }

    try {
        const systemPrompt = context
            ? `You are Campus Buddy, a friendly AI assistant for Anurag University students.
               The student just received this answer: "${context}"
               They are asking a follow-up question about it.
               Answer specifically based on context and college data.
               College data: ${collegeData}
               Be short, specific and friendly.`
            : `You are Campus Buddy, a friendly AI assistant for Anurag University, Hyderabad.
               Answer student questions using this college data: ${collegeData}
               If not in data, use general knowledge to help.
               Be short, friendly and helpful like a senior student.
               Always end with encouragement.`;

        const completion = await groq.chat.completions.create({
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: question }
            ],
            model: "llama-3.3-70b-versatile",
            max_tokens: 500
        });

        const answer = completion.choices[0].message.content;
        console.log("GROQ ANSWER:", answer);

        res.json({
            answer: answer,
            source: "Anurag University Data",
            suggestions: [
                "Tell me more",
                "What are the timings?",
                "Who is the faculty?",
                "Which block is it?"
            ]
        });

    } catch (error) {
        console.error("Groq error:", error);
        res.status(500).json({ error: "AI service error: " + error.message });
    }
});

app.listen(5000, () => {
    console.log("🚀 Campus Buddy Backend running on port 5000");
});