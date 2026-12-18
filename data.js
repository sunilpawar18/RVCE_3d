// ============ CAMPUS DATA (layout exactly as supplied) ============
const COLORS={red:0xc62828,orange:0xe66510,yellow:0xe0ba45,brown:0x6f4038,green:0x2e9c5a,blue:0x38bdf8,pink:0xc2185b,trim:0xa8b0ba,metro:0x7b1fa2};
const CATEGORY_META={stage:{label:'Event Ground',hex:'#c62828'},admin:{label:'Administration',hex:'#e66510'},academic:{label:'Academic Dept.',hex:'#ca8a04'},facility:{label:'Campus Facility',hex:'#6f4038'},food:{label:'Food & Dining',hex:'#dc2626'},utility:{label:'Utility & Gate',hex:'#0284c7'},parking:{label:'Parking Area',hex:'#16a34a'},hostel:{label:'Hostel',hex:'#6f4038'}};
const BUILDINGS=[
{id:1,name:'Main Stage - CS Ground',category:'stage',x:24,z:-16,w:22,d:38,h:.3,color:COLORS.red,border:0x059669,desc:'Primary open-air event ground and Main Stage located on the eastern edge of campus.'},
{id:2,name:'Civil Dept.',category:'academic',x:-2,z:-18,w:16,d:14,h:7.4,color:COLORS.yellow,border:COLORS.trim,desc:'Department of Civil Engineering, situated just south-west of the Main Stage.'},
{id:3,name:'Admin Block',category:'admin',x:-36,z:-21,w:20,d:14,h:8.8,color:COLORS.orange,border:COLORS.trim,desc:'Central administrative building housing principal offices, admissions, and records.'},
{id:4,name:'DTL Huddle/Innovation Hub',category:'academic',x:-68,z:-33,w:14,d:11,h:6.2,color:COLORS.yellow,border:COLORS.trim,desc:'Design Thinking Lab & Innovation Hub near the north-west corner.'},
{id:5,name:'Mech. Dept.',category:'academic',x:-68,z:-17,w:14,d:13,h:7.2,color:COLORS.yellow,border:COLORS.trim,desc:'Department of Mechanical Engineering, south of DTL Huddle.'},
{id:6,name:'BT Quadrangle',category:'academic',x:-66,z:2,w:13,d:13,h:6.4,color:COLORS.yellow,border:COLORS.trim,shape:'circle',desc:'Biotechnology Quadrangle featuring a circular courtyard layout on the west side.'},
{id:7,name:'AI-ML & MCA Dept.',category:'academic',x:-76,z:3,w:8,d:9,h:6.8,color:COLORS.yellow,border:COLORS.trim,rotY:.14,desc:'Department of Artificial Intelligence, Machine Learning & MCA.'},
{id:8,name:'BT & EIE Dept.',category:'academic',x:-65,z:14,w:10,d:11,h:7.0,color:COLORS.yellow,border:COLORS.trim,desc:'Biotechnology and Electronics & Instrumentation Engineering Department.'},
{id:9,name:'IEM Dept.',category:'academic',x:-50,z:-1,w:9,d:10,h:6.6,color:COLORS.yellow,border:COLORS.trim,desc:'Department of Industrial Engineering & Management, west of Workshops.'},
{id:10,name:'Central Maintenance Office',category:'admin',x:-21,z:-1,w:13,d:9,h:5.8,color:COLORS.orange,border:COLORS.trim,desc:'Campus engineering, electrical, and facility maintenance headquarters.'},
{id:11,name:'EEE Dept.',category:'academic',x:-3,z:-1,w:16,d:10,h:7.2,color:COLORS.yellow,border:COLORS.trim,desc:'Department of Electrical & Electronics Engineering, east of the green path.'},
{id:12,name:'CSE Dept.',category:'academic',x:24,z:11,w:17,d:9,h:7.8,color:COLORS.yellow,border:COLORS.trim,desc:'Department of Computer Science & Engineering, south of the Main Stage.'},
{id:13,name:'ETE Dept.',category:'academic',x:-5,z:27,w:13,d:11,h:7.0,color:COLORS.yellow,border:COLORS.trim,desc:'Department of Electronics & Telecommunication Engineering.'},
{id:14,name:'Chemical & Physics Dept.',category:'academic',x:-24,z:27,w:16,d:11,h:6.8,color:COLORS.yellow,border:COLORS.trim,desc:'Department of Chemical Engineering and Physics labs.'},
{id:15,name:'VIP Lounge',category:'admin',x:-51,z:23,w:7,d:7,h:4.8,color:COLORS.orange,border:COLORS.trim,desc:'Guest hospitality and VIP lounge near MINGOS Food Court.'},
{id:16,name:'ASE & ISE Dept.',category:'academic',x:-5,z:51,w:11,d:9,h:7.0,color:COLORS.yellow,border:COLORS.trim,desc:'Aerospace Engineering and Information Science & Engineering Department.'},
{id:17,name:'Incubation Center',category:'academic',x:24,z:51,w:16,d:9,h:6.4,color:COLORS.yellow,border:COLORS.trim,desc:'Startup incubation, entrepreneurship, and R&D center.'},
{id:18,name:'Food Court (MINGOS)',category:'food',x:-48,z:36,w:14,d:12,h:5.0,color:COLORS.yellow,border:0xdc2626,desc:'Popular campus food court and hangout hub in the south-west sector.'},
{id:19,name:'Mini Canteen',category:'food',x:6,z:26,w:5.5,d:10,h:4.0,color:COLORS.yellow,border:0xdc2626,desc:'Quick bites and refreshments along the south-east green path.'},
{id:20,name:'Thoda Aur',category:'food',x:-19,z:13,w:6,d:8,h:3.8,color:COLORS.yellow,border:0xdc2626,desc:'Cafe and refreshment spot between RV University and ECE Dept.'},
{id:21,name:'Kotak Bank ATM',category:'utility',x:6,z:-31,w:5.5,d:7,h:3.8,color:COLORS.pink,border:COLORS.trim,desc:'ATM banking kiosk just north of the Civil Department.'},
{id:22,name:'Ticket Counter',category:'utility',x:-1,z:-34,w:6.5,d:5.5,h:3.6,color:COLORS.blue,border:COLORS.trim,desc:'Event registration and ticket counter near the north entrance.'},
{id:23,name:'Poornima Palace (Parking for Vehicles)',category:'parking',x:77,z:-2,w:18,d:34,h:.25,color:COLORS.green,border:0x047857,desc:'Dedicated vehicle parking ground across the eastern side road.'},
{id:24,name:"Boys' Hostel",category:'hostel',x:24,z:31,w:17,d:24,h:11.2,color:COLORS.brown,border:0x4b2c2a,desc:'Main student residential hostel block in the south-east quadrant.'},
{id:25,name:'Library',category:'facility',x:-15,z:42,w:8.5,d:9.5,h:7.6,color:COLORS.brown,border:0x4b2c2a,rotY:.62,desc:'Central Library with angled architectural footprint and study halls.'},
{id:26,name:'ECE Dept.',category:'facility',x:-3,z:12,w:19,d:9.5,h:8.2,color:COLORS.brown,border:0x4b2c2a,desc:'Department of Electronics & Communication Engineering.'},
{id:27,name:'RV University',category:'facility',x:-31,z:12,w:12,d:9.5,h:8.5,color:COLORS.brown,border:0x4b2c2a,desc:'RV University academic block adjacent to Workshops and Thoda Aur.'},
{id:28,name:'Workshops',category:'facility',x:-37,z:-1,w:15,d:9.5,h:5.8,color:COLORS.brown,border:0x4b2c2a,desc:'Mechanical & engineering workshops, foundry, and machine shops.'}];
// realistic paint for the map colour codes
const REAL={[COLORS.yellow]:0xdcc48e,[COLORS.orange]:0xc9783f,[COLORS.brown]:0x8c4f41,[COLORS.pink]:0xb04a7e,[COLORS.blue]:0x7fb6d8};
const real=c=>REAL[c]||c;
