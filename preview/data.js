// Real content from the live site (index.html), shared by all four design directions.
window.D = {
  name: "Tanmoy Chowdhury",
  role: "Business Automation Expert",
  tagline: ["You run the business.", "I automate the rest."],
  intro: "I'm Tanmoy Chowdhury, a Business Automation Expert. I set up CRM systems, workflows and calling tools for teams in the US, Canada and 7+ other countries, so they stop doing the same tasks by hand.",
  stats: [["3+","Years in automation"],["9+","Countries served"],["100%","Payroll accuracy"],["10+","Tools mastered"]],
  quote: "I don't just build systems. I make sure the numbers add up.",
  about: "My career started in finance, as a Treasury Analyst at Digicon. Today I handle payroll compliance at HomePay and build automations at LofiStack. Working on both sides taught me one thing: a workflow is only useful if the numbers behind it are right. That is what I bring to every project.",
  facts: [["📍","Chattogram, BD"],["🎓","MBA, Management"],["💼","LofiStack · HomePay"],["🗣","Bangla, English"],["🌍","9+ countries"]],
  services: [
    {t:"CRM setup", d:"Full CRM builds with pipelines, forms, calendars and funnels that convert.", tags:["GoHighLevel","Keap","Kartra"], pts:["Pipelines and stages set up","Forms, calendars and funnels","Clean, tagged contact data"], top:true},
    {t:"Workflow automation", d:"Connect your apps so data moves on its own, with no manual copy and paste.", tags:["Make","Zapier"], pts:["Apps connected end to end","Triggers, filters and error alerts","Hours of manual work saved"]},
    {t:"Calling & SMS systems", d:"Power dialers, SMS follow-ups and AI voice agents for sales teams.", tags:["Kixie","Twilio","Simpletalk.ai"], pts:["Power dialer setup","Instant SMS follow-ups","AI voice agent for missed calls"]},
    {t:"Finance & compliance", d:"Payroll management, audits and bank reconciliation for remote-first companies.", tags:["Payroll","Audit","Treasury"], pts:["Remote payroll at 100% accuracy","Audit and compliance checks","Bank reconciliation"]},
    {t:"Graphic design", d:"Social posts, funnel graphics and brand visuals that match your system.", tags:["Canva","Illustrator","Pixlr"], pts:["Funnel and landing graphics","Social media posts","Brand-matched visuals"]},
    {t:"Remote team support", d:"End-to-end operational setup for international teams working across time zones.", tags:["Onboarding","SOPs"], pts:["Team onboarding flows","Clear SOPs and docs","Support across time zones"]}
  ],
  tools: ["GoHighLevel","Keap","Kartra","Make","Zapier","Kixie","Twilio","Simpletalk.ai","Canva","Adobe Illustrator","Microsoft Office"],
  jobs: [
    {r:"Financial Compliance Officer & Signatory", c:"HomePay LLC", url:"https://homepay.io/", p:"Apr 2024 – Present", loc:"Chattogram, Bangladesh", cur:true, k:["100%","payroll accuracy"],
     d:"Manage end-to-end payroll for the company's entire remote workforce with 100% accuracy. Hold legal signing authority and personally audit financial systems so every payment is compliant, on time and secure.", tags:["Payroll","Audit","Compliance"]},
    {r:"Associate Automation Engineer", c:"LofiStack", url:"https://lofistack.com/", p:"Apr 2023 – Present", loc:"Chattogram, Bangladesh", cur:true, k:["9+","countries served"],
     d:"Build remote business systems on GoHighLevel, Keap and Kartra for clients in the US, Canada and 7+ other countries. Connect tools with Make, Zapier and Kixie to keep data flowing and workflows converting.", tags:["GoHighLevel","Keap","Make","Zapier"]},
    {r:"Financial Treasury Analyst", c:"Digicon Technologies Ltd", url:"https://digicontechnologies.com/", p:"Jun 2022 – Mar 2024", loc:"Dhaka, Bangladesh", k:["21 mo","treasury & audit"],
     d:"Recorded and validated all corporate invoices and fiscal documents. Ran bank reconciliations for accurate cash-flow tracking and audit compliance, and sped up the month-end closing process.", tags:["Reconciliation","Invoices","Treasury"]},
    {r:"Field Supervisor", c:"Aleshamart", url:"https://aleshamart.com/", p:"Jun 2022 – Sep 2022", loc:"Part-time · Chattogram, Bangladesh", k:["1:1","door-to-door pitches"],
     d:"Supervised field operations and on-site teams, coordinating daily tasks so every activity ran smoothly. Grew the user base through door-to-door outreach, turning offline shoppers into active e-commerce users.", tags:["Operations","Team Coordination","Outreach"]},
    {r:"Digital Marketing Intern", c:"GAOTek Inc.", url:"https://gaotek.com/", p:"Jan 2022 – Apr 2022", loc:"Internship · USA & Toronto, Canada", k:["2","countries, USA & Canada"],
     d:"Supported digital marketing initiatives, including campaign execution and market research, during a 4-month remote internship.", tags:["Campaigns","Market Research"]}
  ],
  edu: [
    {y:"2021", a:"MBA", f:"Master of Business Administration", m:"Management", s:"Govt. City College, Chattogram"},
    {y:"2019", a:"BBA", f:"Bachelor of Business Administration", m:"Management", s:"Govt. City College, Chattogram"}
  ],
  certs: [
    {t:"Automation Certificate", o:"LofiStack", d:"Issued Sep 2026", cat:"Automation", url:"https://my-certificates.com/certificates/6aa02325da919efad86578b5"},
    {t:"Marketing Representative", o:"Aleshamart", d:"Mar 2021 – May 2021", cat:"Marketing"},
    {t:"Digital Marketing", o:"Learning & Earning Development Project (LEDP)", d:"Jan 2021 – May 2021", cat:"Digital Marketing"},
    {t:"Excel Skills for Business", o:"Coursera", d:"Jul 2020 – Sep 2020", cat:"Microsoft Excel"},
    {t:"Preparing to Manage Human Resources", o:"Coursera", d:"Mar 2020 – Jul 2020", cat:"HR"}
  ],
  links: [
    ["WhatsApp","https://wa.me/8801845242223"],["LinkedIn","https://www.linkedin.com/in/tandhury/"],
    ["Facebook","https://www.facebook.com/tomoy09/"],["Fiverr","https://www.fiverr.com/s/kX86A4k"],
    ["GitHub","https://github.com/YomnaT09"],["Email","mailto:chowdhurytanmoy76@gmail.com"]
  ],
  phone: "+880 1845-242223", tel:"tel:+8801845242223", email:"chowdhurytanmoy76@gmail.com",
  needs: ["CRM setup","Workflow automation","Calling & SMS systems","Finance & compliance","Something else"],
  nav: ["About","Services","Experience","Education","Certifications","Contact"]
};
window.h = (s)=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");
window.form = (cls)=>`<form class="${cls||''}" onsubmit="return false">
  <div class="row2"><label>Name<input placeholder="Your name"></label><label>Email<input placeholder="you@company.com"></label></div>
  <label>What do you need?<select>${D.needs.map(n=>`<option>${n}</option>`).join("")}</select></label>
  <label>Message<textarea rows="4" placeholder="Tell me about the tasks that take up your time"></textarea></label>
  <button type="submit">Send message →</button></form>`;
