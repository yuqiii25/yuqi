// ===============================================================
// PROJECTS: edit the text of your projects here.
// Each project has its own page at the site address + #<id>.
//
//  id     web address of the page, e.g. #reloop (lowercase, no spaces)
//  t      project title          m     module name
//  c      card colour            a     second colour (not used now)
//  cover  cover image            sum   one-line summary
//  team   team size              role  your focus
//  stats  3 key numbers: ["big number","small description"]
//  prob   the problem            did   what we did (list)
//  learn  what I learned (list)  tools tools and methods (list)
//  links  ["Button text","https://..."] (leave [] for none)
//  gal    gallery images: ["img/file.jpg","caption"]
//
// To add an image: put it in public/img, then add
// ["img/your-file.jpg","Your caption"] to that project's gal list.
// Remember the comma between items!
// ===============================================================

export const projects = [
 {id:"kids-lapis",t:"Kids Lapis",m:"Web Application Development",c:"#2c3171",a:"#ffc83d",cover:"img/kl1.jpg",
  sum:"A web app that keeps each child's progress in one place, helping student-care volunteers pick up where the last one left off.",
  team:"Team of 6",role:"AI handover and volunteer pages",
  stats:[["4 user roles","Coordinator, volunteer, parent, child"],["Gemini API","AI summaries for volunteers and parents"],["Desktop + mobile","Every test runs on both"]],
  prob:"Children in student care are looked after by different volunteers, and notes often get lost when the helper changes.",
  did:["Built AI summaries that tell volunteers what to teach next and keep parents updated each week.","Designed the volunteer home page and child profile, with a weekly schedule, search and filters.","Added a backup summary for when the AI is unavailable, and tested the app on desktop and mobile."],
  learn:["Calling external APIs server-side to keep keys secret","Caching AI summaries until the data changes","Building fallbacks for API failures","Writing unit, component and end-to-end tests"],
  tools:["Vue.js","Bootstrap","Axios","Node.js & Express","MongoDB","Google Gemini API","Playwright","GitHub"],
  links:[["Live app","https://kidlapis-2.onrender.com/"],["GitHub repository","https://github.com/Kathlynkan/kidLapis"]],
  gal:[["img/kl5.jpg","Our tech stack"],["img/kl7.jpg","What Kids Lapis gives each person around the child"]]},
 {id:"reloop",t:"ReLoop",m:"Interaction Design & Prototyping",c:"#27614f",a:"#f6a96b",cover:"img/idp1.jpg",
  sum:"A mobile app that lets students list, find and hand over items they no longer need in just a few taps.",
  team:"Team of 7",role:"UX research, design and testing",
  stats:[["2 design rounds","Improved after user feedback"],["49 students","Took part in our A/B test"],["p = 0.019","A clear winner between two designs"]],
  prob:"Students moving out often have usable items they no longer need, but passing them on takes more effort than it's worth.",
  did:["Designed a prototype with listing, search, chat, rewards and locker drop-off.","Improved it after user feedback, such as putting the locker QR code on the home screen.","A/B tested the drop-off banner with 49 students and kept it at the bottom of the screen."],
  learn:["Applying usability heuristics such as error prevention","Designing an A/B test around one variable","Analysing results with a Mann-Whitney U test","Keeping screens consistent with a design system"],
  tools:["Figma","User personas","Usability heuristics","Maze","Excel"],
  links:[],
  gal:[["img/idp12.jpg","Two design iterations: heuristic evaluation and user testing"],["img/idp15.jpg","Main features of the app"],["img/idp16.jpg","Our design system"],["img/idp21.jpg","The two versions we tested"],["img/idp32.jpg","A/B test results"],["img/idp34.jpg","Outcome: keep the banner at the bottom"]]},
 {id:"hospital-process",t:"Hospital Maintenance & Payment Process",m:"Business Process Analysis & Solutions",c:"#0b4dad",a:"#9cc7ff",cover:"img/bp1.jpg",
  sum:"A redesign of how a hospital maintains its medical equipment and pays the vendors who service it.",
  team:"Team of 5",role:"Process analysis and redesign",
  stats:[["~35 hrs → ~3 hrs","Time from service report to vendor payment, in simulation"],["95% → 18%","How busy the Finance Admin was, before and after"],["6 roles","Mapped across the whole process"]],
  prob:"Medical equipment needs regular maintenance, but manual re-typing and one-by-one approvals slowed down vendor payments.",
  did:["Mapped the current process across six roles and two systems in BPMN.","Used simulations to find where work piled up and why.","Redesigned the process with a shared cloud system, automatic document matching and parallel approvals."],
  learn:["Modelling processes in BPMN","Defining roles and system functions with use case diagrams","Finding bottlenecks through simulation","Tracing delays to their root causes","Cutting waiting time with parallel approvals"],  tools:["BPMN","Use case diagrams","Process simulation","Root cause analysis","Business Model Canvas"],  links:[],
  gal:[["img/bp7.jpg","The current process, mapped in BPMN"],["img/bp15.jpg","Bottleneck analysis: the Finance Admin was 95% busy"],["img/bp31.jpg","Heatmap of the redesigned process"],["img/bp38.jpg","Before and after comparison"],["img/bpf5.jpg","Idea 1: an AI model that checks service reports"],["img/bpf10.jpg","Idea 2: digital seals on every document"]]},
 {id:"ev-chargers",t:"EV Charger Business Plan",m:"Modelling & Data Analytics",c:"#0f2a3d",a:"#2fd3a0",cover:"img/mda1.jpg",
  sum:"A business plan for where to build EV chargers in Singapore's HDB towns, and how many.",
  team:"Team of 6",role:"Data, forecasting and modelling",
  stats:[["~700 chargers","Recommended, all AC"],["99.7%","Of 1,000 simulated scenarios stayed profitable"],["2 years","Simple payback on the investment"]],
  prob:"Most Singaporeans live in HDB flats and can't install their own chargers. A charging company with a fixed budget has to choose where to build.",
  did:["Cleaned and combined live charger data with public data on housing, carparks and EV numbers.","Forecast demand up to 2040 and used Excel Solver to find the most profitable mix of chargers.","Tested the plan against 1,000 random scenarios and weighed profit against fair access for every town."],
  learn:["Cleaning and combining data from several sources","Optimising with constraints in Excel Solver","Using sensitivity analysis to find key inputs"],
  tools:["Excel","Solver","Tableau","Forecasting","Monte Carlo simulation","Data cleaning"],
  links:[],
  gal:[["img/mda5.jpg","How each decision affects profit"],["img/mda9.jpg","Forecast of chargeable cars"],["img/mda14.jpg","Trade-off: profit versus access in every town"],["img/mda16.jpg","1,000-scenario simulation"],["img/mda18.jpg","Our recommendation"]]}
];