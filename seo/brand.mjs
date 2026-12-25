// Facts, words and links for Skilleaze CV Builder. Change them here, then run node seo/build.mjs
const fill = (t, c, l = "") => t.replace(/\{c\}/g, c.name).replace(/\{l\}/g, l);
export const B = {
 "name": "Skilleaze CV Builder",
 "site": "https://cvbuilder.skilleaze.com",
 "out": "dist",
 "mode": "file",
 "copyFrom": true,
 "theme": "#050E26",
 "og": "",
 "icons": "<link rel=\"icon\" type=\"image/png\" sizes=\"32x32\" href=\"/assets/icons/favicon-32.png\">",
 "fonts": "https://fonts.googleapis.com/css2?family=Lato:wght@400;700;900&display=swap",
 "logo": "<img src=\"/assets/wordmark-white.png\" alt=\"Skilleaze\">",
 "nav": [
  [
   "Home",
   "/"
  ],
  [
   "Free ATS check",
   "/ats-score-checker"
  ]
 ],
 "cta": [
  "Create my free CV",
  "/ats-cv-builder"
 ],
 "cta2": [
  "Check my ATS score",
  "/ats-score-checker"
 ],
 "trust": "Free to build. No sign up needed to start.",
 "end": [
  "Your next CV can be ready today.",
  "Choose a template, add your details and check your score."
 ],
 "foot": "Skilleaze CV Builder, by Skilleaze Global LLP.",
 "footLinks": [
  [
   "About",
   "/about"
  ],
  [
   "Skilleaze",
   "https://www.skilleaze.com/"
  ]
 ],
 "whatHeads": [
  "How it works",
  "What makes a difference",
  "Start here"
 ],
 "useHead": "CV tips for work in {city}",
 "descEnd": "Free to build and check.",
 "ldType": "WebApplication",
 "ldCat": "BusinessApplication",
 "time": "Applying early in the working week gives your CV a better chance of being seen while the post is new.",
 "sectors": {
  "port": "Show ports, systems and documents you have handled, and the volume you worked with.",
  "tour": "List the property, covers per shift, languages and guest scores, not only duties.",
  "health": "Put your licence, ward and years of practice near the top where recruiters look first.",
  "edu": "Show subjects, levels and results, and add training you have completed.",
  "it": "Name the tools you use and one result from each project.",
  "gov": "Use the exact grade and department names, with dates that match your certificates.",
  "agri": "Mention the crops, land size, machines or food safety training you know.",
  "ind": "Add machines, standards and safety cards, with numbers that show your output.",
  "retail": "Show sales targets, tills, stock work and languages spoken with customers in {city}.",
  "fin": "Mention products, targets and compliance courses with clear figures.",
  "con": "List project types, values and your exact role on each one.",
  "energy": "Put certificates, rotations and safety record in a short, clear block.",
  "craft": "Add a link to photos of your work and name the materials you know best.",
  "media": "Link your portfolio and say what your part was in each project."
 },
 cityH1: (c) => fill("Free CV builder in {c}", c),
 cityLead: (c) => fill("Build a clear, ATS friendly CV for jobs in {c}, with 99 templates and a free score check.", c),
 cityLine: (c) => fill("Employers in these fields often receive many CVs for one post, so yours must be quick to read.", c),
 lang: (c, l) => fill("Write your CV in the language of the job advert. In {c} you may also list {l} as language skills if you speak them.", c, l),
 local: (s, c) => [fill("Is this builder right for jobs in {c}?", c), ({})[c.slug] || fill("Yes. The templates suit most employers in {c}. Read each advert for local requests, such as a photo or visa status.", c)],
};
