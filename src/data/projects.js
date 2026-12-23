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
  sum:"A web app that keeps a child's progress in one place, so each student-care volunteer can pick up where the last one left off.",
  team:"Team of 6",role:"AI handover and volunteer pages",
  stats:[["4 user roles","Coordinator, volunteer, parent, child"],["Gemini API","AI summaries for volunteers and parents"],["Desktop + mobile","Every test runs on both"]],
  prob:"Children in student care are looked after by different volunteers, and parents and coordinators only see pieces of the picture. Notes get lost whenever the helper changes.",
  did:["Built the AI handover feature: the server sends a child's latest 5 sessions to the Google Gemini API and gets back notes on what to teach next, progress and what helps.","Built a weekly AI summary for parents covering their child's learning and social life, with buttons to look back at earlier weeks.","Checked the child's recent mood and repeated struggles before calling the AI, so those facts are always accurate.","Saved summaries in the database so they are reused until a session changes, with a backup summary if the AI is unavailable.","Built the volunteer home page with a weekly schedule, search and filters, and the child profile page with a read-only view for coordinators.","Wrote unit, component and end-to-end tests that run on desktop and on a phone-sized screen."],
  learn:["Building one feature end to end, from the button to the database","Keeping API keys safe by calling external APIs from the server","Designing for a fallback when an outside service fails","Working in a 6-person codebase with shared components"],
  tools:["Vue.js","Bootstrap","Axios","Node.js & Express","MongoDB","Google Gemini API","Playwright","GitHub"],
  links:[["Live app","https://kidlapis-2.onrender.com/"],["GitHub repository","https://github.com/Kathlynkan/kidLapis"]],
  gal:[["img/kl5.jpg","Our tech stack"],["img/kl7.jpg","What Kids Lapis gives each person around the child"]]},
 {id:"reloop",t:"ReLoop",m:"Interaction Design & Prototyping",c:"#27614f",a:"#f6a96b",cover:"img/idp1.jpg",
  sum:"A mobile app that lets students list, find and hand over items they no longer need in just a few taps.",
  team:"Team of 7",role:"UX research, design and testing",
  stats:[["2 design rounds","Improved after user feedback"],["49 students","Took part in our A/B test"],["p = 0.019","A clear winner between two designs"]],
  prob:"Students moving out often have usable items they no longer need, but listing them, finding someone and arranging a handover takes more effort than it's worth.",
  did:["Built a persona of a final-year student moving out of a hostel, and mapped his goals and frustrations.","Designed the prototype with listing, search, chat, rewards and locker drop-off features, plus a simple design system.","Made three key changes in the second round: showing the handover button only at the right step, putting the locker QR code on the home screen, and letting users choose another locker.","Ran an A/B test with 49 students on whether the drop-off banner works better at the top or bottom of the screen, and analysed it with a Mann-Whitney U test."],
  learn:["Starting from real user problems, not from how the app looks","Using usability principles like error prevention and user control","Settling design debates with a controlled test instead of opinions","Easy to see is not the same as easy to use"],
  tools:["Prototyping","User personas","Usability heuristics","A/B testing","Maze","Statistics"],
  links:[],
  gal:[["img/idp12.jpg","Change 1: show the handover button only after the item is collected"],["img/idp15.jpg","Main features of the app"],["img/idp16.jpg","Our design system"],["img/idp21.jpg","The two versions we tested"],["img/idp32.jpg","A/B test results"],["img/idp34.jpg","Outcome: keep the banner at the bottom"]]},
 {id:"hospital-process",t:"Hospital Maintenance & Payment Process",m:"Business Process Analysis & Solutions",c:"#0b4dad",a:"#9cc7ff",cover:"img/bp1.jpg",
  sum:"An analysis and redesign of how a hospital maintains its medical equipment and pays the vendors who service it.",
  team:"Team of 5",role:"Process analysis and redesign",
  stats:[["~35 hrs → ~3 hrs","Time from service report to vendor payment, in simulation"],["95% → 18%","How busy the Finance Admin was, before and after"],["6 roles","Mapped across the whole process"]],
  prob:"Monitors, pumps and ventilators need regular maintenance. Behind that is a slow paper trail: reports are re-typed by hand, approvals happen one after another, and the finance team is stretched to capacity.",
  did:["Mapped the current process across six roles and two systems in BPMN.","Ran simulations to find where work piled up, and traced the root causes of each delay.","Redesigned the process around a shared cloud system, automatic document matching and parallel approvals.","Proposed two further ideas: an AI model trained on contracts and past reports that checks each service report, and digital seals that prove documents haven't been changed before payment."],
  learn:["Mapping a real process end to end and measuring it","Using simulation to find bottlenecks instead of guessing","Thinking through how a change affects every role, not just the system","Writing a business case with the Business Model Canvas"],
  tools:["BPMN","Process simulation","Root cause analysis","Business Model Canvas"],
  links:[],
  gal:[["img/bp7.jpg","The current process, mapped in BPMN"],["img/bp15.jpg","Bottleneck analysis: the Finance Admin was 95% busy"],["img/bp31.jpg","Heatmap of the redesigned process"],["img/bp38.jpg","Before and after comparison"],["img/bpf5.jpg","Idea 1: an AI model that checks service reports"],["img/bpf10.jpg","Idea 2: digital seals on every document"]]},
 {id:"ev-chargers",t:"EV Charger Business Plan",m:"Modelling & Data Analytics",c:"#0f2a3d",a:"#2fd3a0",cover:"img/mda1.jpg",
  sum:"A business plan for where, and how many, EV chargers a charging company should build in Singapore's HDB towns.",
  team:"Team of 6",role:"Data, forecasting and modelling",
  stats:[["~700 chargers","Recommended, all AC"],["99.7%","Of 1,000 simulated scenarios stayed profitable"],["2 years","Simple payback on the investment"]],
  prob:"Most Singaporeans live in HDB flats and can't install their own chargers. A charging company has a fixed budget and has to decide which towns to build in, and how many fast or slow chargers to use.",
  did:["Collected live EV charger data over several days, plus public data on housing, carparks, COE quotas and EV numbers, then cleaned and combined it.","Forecast the number of chargeable cars and electricity prices up to 2040.","Used Excel Solver to find the most profitable mix of chargers across towns within budget and power limits.","Tested the plan against 1,000 random scenarios and checked which inputs mattered most.","Looked at the trade-off between profit and giving every town fair access."],
  learn:["Turning a business question into a model with clear decisions, limits and goals","Cleaning messy real-world data before trusting it","Forecasting and optimisation in spreadsheets","Explaining trade-offs, not just the answer"],
  tools:["Excel","Solver","Tableau","Forecasting","Monte Carlo simulation","Data cleaning"],
  links:[],
  gal:[["img/mda5.jpg","How each decision affects profit"],["img/mda9.jpg","Forecast of chargeable cars"],["img/mda14.jpg","Trade-off: profit versus access in every town"],["img/mda16.jpg","1,000-scenario simulation"],["img/mda18.jpg","Our recommendation"]]}
];
