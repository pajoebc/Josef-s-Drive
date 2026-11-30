/* Josef's Drive - edit the DATA section to change portfolio content. */
const D = "Nov 29, 2026";
const PH = "Placeholder. Replace with the real document or evidence.";
let n = 0;
const F = (name, desc, kids, o = {}) => ({ id: "n" + ++n, name, kind: "folder", desc, kids, mod: D, ...o });
const X = (name, type, desc, o = {}) => ({ id: "n" + ++n, name, kind: "file", type, desc, ph: true, mod: D, ...o });

const DP = "./";
const PHOTOS = [
  ["tan-kaftan-embroidered-front", "Tan Kaftan: Embroidered Front Panel", "Tan kaftan with quilted-stitch front panel and matching trousers."],
  ["tan-kaftan-back-nameplate", "Tan Kaftan: Dowslakers Nameplate", "Rear view showing the Dowslakers metal nameplate at the back yoke."],
  ["royal-blue-embroidered-set-with-cap", "Royal Blue Embroidered Set with Cap", "Royal blue short-sleeve set with embroidered bib and matching cap."],
  ["navy-striped-set-with-trousers", "Navy Striped Set with Trousers", "Navy and black striped tunic with patch pocket and matching trousers."],
  ["charcoal-kaftan-button-pocket-detail", "Charcoal Kaftan: Button and Pocket Detail", "Close-up of contrast stitching, crystal buttons and chest pocket."],
  ["charcoal-kaftan-cuff-detail", "Charcoal Kaftan: Cuff Detail", "Close-up of the cuff, sleeve placket and button."],
  ["rust-kaftan-embroidered-shoulder", "Rust Kaftan: Embroidered Shoulder", "Rust kaftan with black scroll embroidery and mandarin collar."],
  ["blue-striped-shirt-floral-embroidery", "Blue Striped Shirt: Floral Embroidery", "Striped zip shirt with navy floral embroidery and collar detail."]
];
const pic = (i, c) => `<figure class="cs-fig"><img src="${DP}${PHOTOS[i][0]}.jpg" alt="${PHOTOS[i][1]}" loading="lazy"><figcaption>${c || PHOTOS[i][1]}</figcaption></figure>`;
const CASE = `<div class="cs-k">DOWSLAKERS</div><h2 class="cs-h">Building a stronger digital presence for premium menswear.</h2>
<div class="cs-tags"><span>Brand Positioning</span><span>Digital Growth</span><span>Media &amp; Marketing</span></div>
${pic(2, "")}
<p class="cs-m">Engagement commencement: September 2026<br>Role: Marketing &amp; Growth Consultant</p>
<div class="cs-k">THE BRAND</div>
<p class="cs-p">Dowslakers is a premium ready-made menswear brand serving ambitious Nigerian men.</p>
<p class="cs-p">Its brand direction is built around distinction, personal presentation and executive presence.</p>
<div class="cs-k">THE TARGET CUSTOMER</div>
<div class="cs-box"><b>THE AMBITIOUS NIGERIAN MAN</b><p>Professionals, executives and entrepreneurs who understand the value of how they present themselves.</p></div>
<div class="cs-k">THREE STRATEGIC WORKSTREAMS</div>
<div class="cs-card" style="background:#d3e3fd"><b>BRAND POSITIONING</b><ul><li>Premium market positioning.</li><li>Target customer definition.</li><li>Brand identity and messaging.</li><li>Product and service architecture.</li></ul></div>
<div class="cs-card" style="background:#c4eed0"><b>DIGITAL GROWTH</b><ul><li>Competitive intelligence.</li><li>Customer acquisition opportunities.</li><li>Digital customer journey.</li><li>Website opportunity assessment.</li><li>Retention and advocacy strategy.</li></ul></div>
<div class="cs-card" style="background:#fce8b2"><b>MEDIA &amp; MARKETING</b><ul><li>Content and media direction.</li><li>Product photography direction.</li><li>Social media development.</li><li>Brand storytelling.</li><li>Campaign concepts.</li></ul></div>
<div class="cs-k">THE DIGITAL GROWTH FRAMEWORK</div>
<div class="cs-flow"><span>POSITIONING</span><i>↓</i><span>DISCOVERY</span><i>↓</i><span>SOCIAL &amp; CONTENT</span><i>↓</i><span>CUSTOMER CONVERSION</span><i>↓</i><span>CUSTOMER EXPERIENCE</span><i>↓</i><span>RETENTION &amp; ADVOCACY</span></div>
<div class="cs-k">MEDIA &amp; BRAND DEVELOPMENT</div>
<div class="cs-grid">${pic(0)}${pic(3)}${pic(6)}${pic(7)}</div>
<ul class="cs-ul"><li>Product presentation and visual direction.</li><li>Social media development.</li><li>Brand storytelling and campaign concepts.</li><li>Customer appreciation communication.</li></ul>
<div class="cs-box"><b>Anniversary creative direction</b><p>“12 years of Dowslakers. 12 years of dressing distinction.”</p><p>The messaging explored an audience of men who lead, build and command attention.</p></div>
<div class="cs-k">STRATEGIC INTENT</div>
<h2 class="cs-h">Protect the premium identity. Strengthen the digital growth structure.</h2>
<p class="cs-p">An ongoing contract engagement focused on strengthening Dowslakers’ brand positioning, digital growth strategy and marketing development.</p>
<p class="cs-s">This case study presents the strategic scope and work developed during the engagement. No unverified performance results are claimed.</p>`;

/* VirtiumStack content helpers */
const H = (t) => `<div class="cs-k">${t}</div>`;
const T = (t) => `<p class="cs-p">${t}</p>`;
const UL = (a) => `<ul class="cs-ul">${a.map((x) => `<li>${x}</li>`).join("")}</ul>`;
const BX = (t, p) => `<div class="cs-box"><b>${t}</b><p>${p}</p></div>`;
const VC = [
  ["virtiumstack-creative-01-wrong-audience.jpg", "Creative 1: “You may be paying to advertise your business to the wrong audience.”"],
  ["virtiumstack-creative-02-spend-another-naira.jpg", "Creative 2: “Before you spend another naira on ads, read this!”"],
  ["virtiumstack-creative-03-dont-boost-another-post.jpg", "Creative 3: “Don’t boost another post until you read this!”"],
  ["virtiumstack-creative-04-borrow-money-ads.jpg", "Creative 4: “Don’t go and borrow money to run ads until you read this!”"]
];
const vpic = (i) => `<figure class="cs-fig"><img src="./${VC[i][0]}" alt="${VC[i][1]}" loading="lazy"><figcaption>${VC[i][1]}</figcaption></figure>`;
const FIG = BX("Campaign figures", "Amount spent: less than ₦200,000<br>Reach: more than 163,500<br>Impressions: more than 402,642<br>Link clicks: more than 30,286<br>Link CTR: 6.35%<br>Cost per link click: ₦6.55<br>Landing page views: more than 17,874<br>Cost per result: ₦7.75");

const D_SEG = H("AUDIENCE SEGMENTATION STRATEGY") +
  T("Segmentation comes before the advertising. VirtiumStack starts by describing the customer in plain terms: who they are, what they want and where they spend their attention. That description is then turned into targeting a platform can use.") +
  H("WHAT GETS EXAMINED") +
  UL(["<b>Demographics:</b> age range, role, income and business stage.", "<b>Interests:</b> the topics, pages and communities the audience already follows.", "<b>Behaviours:</b> how they search, buy and respond to advertising.", "<b>Pain points:</b> the problem that makes them act, in their own words.", "<b>Buying motivations:</b> what drives the decision, whether status, security, speed, savings or growth.", "<b>Geography:</b> the cities and regions where the offer is relevant.", "<b>Customer intent:</b> whether someone is browsing, comparing or ready to buy."]) +
  H("FROM RESEARCH TO TARGETING") +
  T("Every segment becomes its own ad set, with its own interests, locations and message. This keeps results comparable. The Audience Targeting Template campaign ran on four personas: struggling SMEs, student business owners, CEOs and Managing Directors, and digital marketers.") +
  T("The free Audience Targeting Template gives business owners the same process, so they can define their customers before they pay for reach.");

const D_CAP = H("CLIENT ACQUISITION PLAN") +
  T("VirtiumStack wins clients through research and relevance. Each prospect goes through nine stages.") +
  UL(["<b>Research.</b> Find a suitable business and study its digital presence.", "<b>Diagnose.</b> Identify a specific growth gap.", "<b>Strategic asset.</b> Prepare something useful before making contact, such as an audit or a short recommendation.", "<b>Decision-maker.</b> Find out who has the authority to act on it.", "<b>Contact.</b> Reach that person with a short, personal message.", "<b>Value.</b> Open with the asset. The pitch comes later.", "<b>Conversation.</b> Talk through their situation and priorities.", "<b>Validate.</b> Test the fit, the scope and the expectations on both sides.", "<b>Recommend.</b> Present a clear plan of work."]) +
  T("The client sees evidence of understanding before any commitment is made. VirtiumStack only takes on work where it can add value.");

const D_GROW = H("GROWTH STRATEGY") +
  BX("Philosophy", "Influence is a skill. Growth is a system. Success can be engineered.") +
  T("VirtiumStack is a Growth &amp; Influence Ecosystem. Research, strategy, advertising, outreach and education feed one another, so what is learned in one area sharpens the next.") +
  H("DIAGNOSE → PRESCRIBE → EXECUTE") +
  UL(["<b>Diagnose.</b> Audience research, prospect research and a review of the digital presence show what is holding growth back.", "<b>Prescribe.</b> A strategy built around that diagnosis: positioning, audience segments, messaging and channels.", "<b>Execute.</b> Performance marketing, creative development, outreach and email-list building, with results measured as they come in."]) +
  T("Education and community sit inside the same system. Teaching digital marketing builds trust and an audience that VirtiumStack learns from and serves.");

const D_FRAME = H("AUDIENCE TARGETING FRAMEWORK") +
  T("A working sequence taken from the free Audience Targeting Template.") +
  UL(["<b>1. Define the business objective.</b> Pick one measurable goal, such as enquiries or sales.", "<b>2. Identify the ideal customer.</b> Who they are, what they do and what they earn.", "<b>3. Segment the audience.</b> Split people by need as well as demographics.", "<b>4. Understand pain points and buying motivations.</b> What pushes each segment to act.", "<b>5. Identify relevant locations.</b> Where the offer applies and can be delivered.", "<b>6. Translate insights into advertising audiences.</b> Interests, behaviours, locations and lookalikes.", "<b>7. Test and refine.</b> Change one variable at a time and keep what works."]);

const D_OUT = H("COLD OUTREACH COPY") +
  T("Every outreach message rests on something observed about the recipient’s business. The examples below use square brackets for the details that change.") +
  H("EMAIL STRUCTURE") +
  UL(["<b>Subject.</b> Short and specific, naming the business or what was noticed.", "<b>Opening.</b> One sentence that shows the business was studied.", "<b>Value.</b> The observation, with a short recommendation or asset.", "<b>Call to action.</b> A single easy question."]) +
  H("PERSONALISED EXAMPLE") +
  BX("Subject: A thought on [Business]’s Instagram", "Hello [Name], [Business] posts regularly, but nothing in the posts tells a new customer what to do next. I wrote a short note on three changes that would make the page easier to buy from. May I send it over?") +
  H("AUDIT-LED EXAMPLE") +
  BX("Subject: I reviewed [Business]’s online presence", "Hello [Name], I went through how [Business] shows up on search and social and found two gaps in how new customers find you. I put them on one page. Would you like to see it?") +
  H("FOLLOW-UP") +
  BX("Four to five days later", "Hello [Name], following up on my note about [observation]. It takes two minutes to read, and I am happy to talk it through.") +
  H("VALUE-LED CONVERSATION STARTER") +
  BX("Question", "When someone new finds [Business] online, what do you want them to do next? The answer shapes what I would suggest.");

const D_RES = H("PROSPECT RESEARCH METHODOLOGY") +
  T("Research is the first stage of VirtiumStack’s client acquisition work, and it happens before any contact is made.") +
  UL(["<b>Business identification.</b> Find businesses that match a clear criterion.", "<b>Digital presence.</b> Review the website, social accounts, search visibility and customer reviews.", "<b>Brand and marketing observations.</b> Note the positioning, the messaging and how consistent both are.", "<b>Customer acquisition opportunities.</b> Look for where customers could be found more easily or converted better.", "<b>Decision-makers.</b> Identify who owns marketing and growth decisions, using public business information.", "<b>Growth diagnosis.</b> Choose the one or two gaps that matter most.", "<b>Strategic asset.</b> Prepare a personalised audit or recommendation before reaching out."]) +
  T("Businesses researched so far include Bueno Lifestyle, Paddy, Sun King, Drink Nature and Amuludun.");

const D_CRE = H("AUDIENCE TARGETING TEMPLATE | CREATIVE STRATEGY") +
  T("<b>Creative objective.</b> Win the attention of business owners and marketers, then move them to the landing page to request the free Audience Targeting Template.") +
  H("THE FOUR HOOKS") +
  UL(["“You may be paying to advertise your business to the wrong audience.”", "“Read this before spending another naira on ads.”", "“Don’t boost another post until you read this.”", "“Stop borrowing money to run ads until you read this.”"]) +
  H("PERSONAS") +
  T("Struggling SMEs, student business owners, CEOs and Managing Directors, and digital marketers. Each hook speaks to a worry about advertising spend that one or more of these groups share.") +
  H("MESSAGING RATIONALE") +
  T("Each hook interrupts the habit of spending first and thinking afterwards, then points to the free template as the next step. The offer stays the same across every creative. Only the hook and the visual change.") +
  H("TESTING") +
  T("Four variations of the same offer let the campaign test which tension people responded to, across the four personas.") +
  vpic(0) + vpic(1) + vpic(2) + vpic(3);

const CASE_V = H("VIRTIUMSTACK") + `<h2 class="cs-h">Building a Growth &amp; Influence Ecosystem</h2>` + vpic(0) +
  H("WHAT VIRTIUMSTACK IS") +
  T("VirtiumStack is a Growth &amp; Influence Ecosystem for businesses and marketers. It is intelligent, ambitious, practical, innovative and community-driven, African in perspective and built to global standards.") +
  BX("Philosophy", "Influence is a skill. Growth is a system. Success can be engineered.") +
  H("OPERATING MODEL") +
  T("Diagnose → Prescribe → Execute. Research finds the problem, strategy answers it and execution is measured.") +
  H("CAPABILITIES") +
  UL(["Performance marketing", "Audience segmentation and targeting", "Creative and advertising development", "Research-led client acquisition", "Cold outreach and prospect research", "Email-list building and growth strategy", "Digital marketing education and community development"]) +
  H("PROJECT 1: AUDIENCE TARGETING TEMPLATE CAMPAIGN") +
  T("A paid campaign that sent relevant traffic to a Jotform page where business owners and marketers could request a free Audience Targeting Template. It ran on four personas and four messaging hooks.") +
  FIG + vpic(1) + vpic(3) +
  H("PROJECT 2: POST TO PROFIT") +
  T("A free four-hour digital marketing bootcamp for the VirtiumStack community.") +
  BX("Event plan", "Audience: business owners, creators and digital marketers. Content: content strategy, viral architecture, paid advertising and social media management. Mentorship and professional referral opportunities.") +
  BX("Planned targets", "A promotional budget of ₦15,000 over nine days, with a target of 60 registrations and 10 volunteers.");

/* Washr content */
const WC = [
  ["washr-creative-01-myth-vs-fact-new-clothes.png", "Creative 1: “Monday, Do you know?” Myth and fact on washing new clothes."],
  ["washr-creative-02-save-time-save-money.png", "Creative 2: “Use Washr. Save time, save money.”"],
  ["washr-creative-03-real-people-real-convenience.png", "Creative 3: “Real people. Real time. Real convenience.” with a customer’s chat."],
  ["washr-creative-04-your-time-small-things.png", "Creative 4: “Your time was never meant for small things.”"],
  ["washr-creative-05-monday-tip-jeans.png", "Creative 5: “Monday Tip: your jeans don’t need washing after every wear.”"]
];
const WS = [
  ["washr-calculator-01-landing.png", "Calculator landing page"],
  ["washr-calculator-02-shirts.png", "Question: how many shirts do you own?"],
  ["washr-calculator-03-dresses-suits.png", "Question: how many dresses or suits do you own?"],
  ["washr-calculator-04-trousers.png", "Question: how many pants or trousers do you own?"],
  ["washr-calculator-05-dry-cleaning.png", "Question: how often do you dry clean per month?"],
  ["washr-calculator-06-lagos-area.png", "Question: where do you live in Lagos?"],
  ["washr-calculator-07-calculating.png", "Calculating screen"],
  ["washr-calculator-08-result.png", "Result and breakdown"],
  ["washr-calculator-09-survey-form.png", "Survey form"]
];
const wpic = (a, i, cap) => `<figure class="cs-fig"><img src="./${a[i][0]}" alt="${a[i][1]}" loading="lazy"><figcaption>${cap === undefined ? a[i][1] : cap}</figcaption></figure>`;
const CALC = "https://washr-sigma.vercel.app/calculator";
const COUNTER = `<div class="wc"><div class="wc-n">₦3.8m<span>+</span></div><div class="wc-l"></div><div class="wc-s wc-s1">GENERATED IN THE FIRST 60 DAYS</div><div class="wc-s wc-s2">₦0 SPENT ON PAID ADVERTISING</div></div>`;
function washrCounter(root) {
  const c = root.querySelector(".wc");
  if (!c || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
  const n = c.querySelector(".wc-n");
  const fin = n.innerHTML;
  c.classList.add("wc-run");
  n.textContent = "₦0";
  const T = 2800, t0 = performance.now() + 400;
  const ease = (p) => 1 - Math.pow(1 - p, 4);
  requestAnimationFrame(() => c.classList.add("wc-go"));
  (function tick(now) {
    if (!c.isConnected) return;
    const p = Math.min(1, Math.max(0, (now - t0) / T));
    if (p < 1) { n.textContent = "₦" + Math.round(3800000 * ease(p)).toLocaleString("en-US"); requestAnimationFrame(tick); return; }
    n.innerHTML = fin;
    setTimeout(() => c.classList.add("wc-a"), 250);
    setTimeout(() => c.classList.add("wc-b"), 900);
  })(performance.now());
}

const SURVEY = "Washr used a survey form to test market availability and validate demand. It collected a name, phone number, pickup address and preferred pickup time. It was a market-validation exercise.";
const MVP = "The Washr MVP is in production. It will go live as soon as it is ready.";

const W_CASE = COUNTER + H("WASHR TECHNOLOGIES") + `<h2 class="cs-h">Laundry pickup and delivery for Lagos</h2>` +
  T("Washr Technologies Limited is a laundry pickup and delivery business. It started in Gbagada and Yaba, Lagos, with its digital presence on WordPress and Truehost. Its founder is Olusesan Josephs.") +
  H("THE PROPOSITION") +
  T("Washr’s proposition rests on vetted and approved laundromat partners, free pickup and delivery, a 48-hour turnaround, and payment supported by escrow with a 100% money-back guarantee.") +
  H("MARKETING") +
  T("Washr’s marketing included numerous static creatives and animated videos. The creatives below are selected examples from that wider collection. They teach, they make the case for saving time and money, and one shows a real customer’s chat. Each carries the same link.") +
  wpic(WC, 1, WC[1][1]) + wpic(WC, 2, WC[2][1]) +
  H("MARKET VALIDATION") +
  T(SURVEY) +
  H("THE CALCULATOR") +
  T("Washr built a live calculator that works out what bad laundry costs a Lagos professional each year. It asks five questions, shows a breakdown, and leads to the survey form.") +
  wpic(WS, 0, "The calculator opens with a promise of an answer in 60 seconds.") + wpic(WS, 7, "The result screen with its breakdown.") + wpic(WS, 8, "The survey form behind the Book Now button.") +
  BX("Try it", `<a href="${CALC}" target="_blank" rel="noopener">Open the live Washr calculator</a>`) +
  H("THE MVP") +
  T(MVP) +
  H("RESULT") +
  T("In its first 60 days Washr generated ₦3.8m+ in revenue, with ₦0 spent on paid advertising.");

const W_BUILD = H("BUSINESS BUILDING") +
  T("Washr Technologies Limited is a laundry pickup and delivery business. It began in two Lagos neighbourhoods, Gbagada and Yaba, and its first digital infrastructure ran on WordPress and Truehost.") +
  H("THE PROPOSITION") +
  UL(["Vetted and approved laundromat partners that meet Washr’s quality standards.", "Free pickup and delivery.", "A 48-hour turnaround.", "Payment supported by escrow, with a 100% money-back guarantee."]) +
  H("MARKET VALIDATION") +
  T(SURVEY) +
  H("THE MVP") +
  T(MVP);

const W_MKT = H("MARKETING &amp; GROWTH") +
  T("Washr’s marketing included numerous static creatives and animated videos. The five below are selected examples from that wider collection. Two carry a Monday label, one a myth and fact post and the other a washing tip. The others make the case for saving time and money, show a customer’s own chat, and ask people to stop spending attention on small chores. Each of these examples carries the money-back escrow and vetted partner assurances and the same link.") +
  wpic(WC, 0) + wpic(WC, 1) + wpic(WC, 2) + wpic(WC, 3) + wpic(WC, 4) +
  T("The first 60 days ran with ₦0 spent on paid advertising.") +
  H("B2B GROUNDWORK") +
  T("A B2B sales strategy was also developed for Washr: cold email templates for six industry sectors, an 826-company Lagos target list, a contact research method and customer re-engagement messaging.");

const W_LEAD = H("LEAD GENERATION: THE WASHR CALCULATOR") +
  T("The calculator puts a number on what poor laundry costs a Lagos professional, then leads that person to a survey form. Its landing page promises an answer in 60 seconds and states that over 5,000 Lagos professionals have checked their number.") +
  BX("Live calculator", `<a href="${CALC}" target="_blank" rel="noopener">Open the live Washr calculator</a>`) +
  H("THE JOURNEY") +
  UL(["<b>Landing.</b> “How much are you losing to bad laundry?” and a Calculate Now button.", "<b>Five questions.</b> Shirts, dresses or suits, pants or trousers, dry cleans per month, and the area of Lagos the person lives in.", "<b>Calculation.</b> A short screen shows the report being built.", "<b>Result.</b> A yearly loss figure with a breakdown into ruined clothes, time wasted and hidden costs, and a ten-year total.", "<b>Survey.</b> A Book Now button opens the survey form for name, phone number, pickup address and preferred pickup time.", "<b>Sharing.</b> The result can be shared by WhatsApp or on X."]) +
  H("THE SURVEY") +
  T(SURVEY) +
  wpic(WS, 0) + wpic(WS, 1) + wpic(WS, 4) + wpic(WS, 5) + wpic(WS, 6) + wpic(WS, 7) + wpic(WS, 8) +
  H("THE MVP") +
  T(MVP);

const W_RES = COUNTER + H("RESULTS") +
  UL(["<b>₦3.8m+</b> generated in revenue in the first 60 days.", "<b>₦0</b> spent on paid advertising in the same period."]) +
  T("The work behind the result sits in the other Washr folders: selected marketing creatives, the live calculator with its screenshots, and the survey form it leads to.") + wpic(WC, 2);

/* About, CV, contact and opportunity flow */
const PHOTO = "./olusesan-josephs-profile.jpg";
const CVFILE = "./olusesan-josephs-cv.pdf";
const CONTACT = {
  phone: "+2348108424295", phoneLabel: "+234 810 8424 295",
  email: "olusesanakinyokun1@gmail.com",
  x: "https://x.com/pajoebc", xLabel: "@pajoebc",
  linkedin: "https://www.linkedin.com/in/olusesan-akinyokun-8448a5277"
};
const IC = {
  call: '<svg viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>',
  mail: '<svg viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>',
  x: '<svg viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
  li: '<svg viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
  card: '<svg viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>'
};
const CONTACT_CARD = () => `<div class="ct"><div class="ct-h">Contact Me</div>
  <a class="ct-r" href="tel:${CONTACT.phone}">${IC.call}<span><b>Call</b>${CONTACT.phoneLabel}</span></a>
  <a class="ct-r" href="mailto:${CONTACT.email}">${IC.mail}<span><b>Email</b>${CONTACT.email}</span></a>
  ${CONTACT.linkedin ? `<a class="ct-r" href="${CONTACT.linkedin}" target="_blank" rel="noopener">${IC.li}<span><b>LinkedIn</b>Olusesan Akinyokun</span></a>` : ""}
  <a class="ct-r" href="${CONTACT.x}" target="_blank" rel="noopener">${IC.x}<span><b>X</b>${CONTACT.xLabel}</span></a>
  <button class="ct-r" data-vcard="1">${IC.card}<span><b>Save contact</b>Add Olusesan to your contacts</span></button></div>`;

const ABOUT_DOC = `<figure class="cs-fig"><img src="${PHOTO}" alt="Olusesan Josephs" style="width:auto;max-width:100%;max-height:420px;margin:0 auto"></figure>` +
  H("ABOUT OLUSESAN JOSEPHS") + `<h2 class="cs-h">Marketing and growth, built from the ground up</h2>` +
  T("I am a marketing and growth professional based in Lagos, with more than seven years of experience across technology, consumer services, healthcare, education and hospitality. I lead growth and marketing strategy at VirtiumStack and I founded Washr Technologies, where I head marketing and growth. My work sits where research meets execution. I study a market until I understand why people buy, then build the campaigns, content and customer journeys that act on it.") +
  H("HOW I GOT HERE") +
  T("My first marketing role was an internship at Amazing Grace Universal School in Idanre, in 2018 and 2019. The school had almost no online presence, so I built its website and social profiles, set up its Google Business listing and put foundational SEO in place. I also created digital enrolment campaigns.") +
  T("In 2020 I started growing a WhatsApp-based cryptocurrency marketplace at Pajoehub Digital Services. Trust was the hard problem. Through educational content, social proof and referrals I acquired more than 500 users, over 60% of them through referrals, without paid advertising. I also developed the onboarding and customer communication sequences that reduced friction and supported conversion.") +
  T("From October 2022 to November 2024 I was Marketing & Customer Acquisition Lead at JOAA Laundromat, a neighbourhood laundry service in Lagos. Grassroots marketing and community engagement took its customer base from zero to more than 85 monthly active customers in 12 months, with retention above 70% and more than half of new customers coming by referral. I managed a team of five.") +
  T("In 2025 I worked as Digital Marketer at Prisms Healthcare, a radiology and pathology diagnostic centre. I built digital marketing plans for services such as CT scans, digital mammography and X-ray imaging, produced educational content that made clinical services easier for non-technical audiences to understand, and worked with clinical colleagues so that every marketing claim matched the service’s real capabilities and medical standards. That August I also consulted for Afemai Wonder City, a cinema, restaurant and lounge in Auchi. I analysed its sales and market conditions and presented findings and a marketing roadmap to its Board of Directors.") +
  H("THE BUSINESSES I BUILD AND GROW") +
  T("<b>Washr Technologies Limited.</b> I founded Washr in August 2025 and lead its marketing and growth. It is a laundry pickup and delivery business in Lagos with escrow-protected payment. In its first 60 days it generated ₦3.8m+ in revenue with ₦0 spent on paid advertising, through organic content, positioning, WhatsApp, social media and referrals. The business has a 60% repeat rate and a 4.8/5 customer satisfaction rating. I built its service positioning and created a lead-generation calculator that shows Lagos professionals what bad laundry costs them. I also developed B2B marketing initiatives for corporate clients, with a projected ₦180 million annual revenue opportunity across five signed contracts, and prepared partnership and investor materials that led to meetings with Moniepoint MFB and Paystack. The Washr MVP is in production and will go live as soon as it is ready.") +
  T("<b>VirtiumStack.</b> VirtiumStack is a growth and influence business, and I lead its marketing strategy, brand positioning and growth work. It runs on one method, Diagnose, Prescribe, Execute, and one belief: influence is a skill, growth is a system and success can be engineered. Its Audience Targeting Template campaign reached more than 163,500 people for less than ₦200,000. I also initiated POST TO PROFIT, a digital marketing education programme for entrepreneurs and young people.") +
  T("<b>Dowslakers.</b> Since September 2026 I have been a contract Growth Strategy Consultant for Dowslakers, a premium ready-made menswear brand, through VirtiumStack. I developed a 90-day digital growth strategy from research into its market, audience and competitors, defined its target customer and positioning, set content direction for Instagram, TikTok and Facebook, and mapped the customer journey from social discovery through WhatsApp guidance to purchase.") +
  H("HOW I WORK") +
  T("I start with the customer. Before I choose a channel I want to know who is buying, what worries them and where they already spend their attention. Much of my work has been in low-budget, low-trust markets, so I rely on what earns belief: useful content, visible proof and referrals. I follow the research with a plan that someone can carry out, and I have presented those plans to business owners, boards and senior stakeholders.") +
  T("Project management is part of the job. I coordinate delivery across content, audience development and acquisition, and I am working towards my Project Management Professional (PMP) certification.") +
  H("WHAT I BRING") +
  UL(["Marketing strategy and planning", "Product positioning and messaging", "Customer and market research", "Customer acquisition and retention", "Growth strategy", "Digital campaign planning and execution", "Content and social media strategy", "Customer journey and conversion", "SEO", "Community growth and partnerships", "B2B marketing and lead generation", "Marketing analytics", "Stakeholder and project management"]) +
  T("Tools I work with include Meta Business Suite, Meta Ads Manager, Google Analytics, Google Search Console, Google Workspace, Canva, WhatsApp Business and Notion.") +
  H("EDUCATION") +
  UL(["B.Sc. Microbiology, Lagos State University (LASU), 2020 to 2024", "Project Management Professional (PMP) certification, in progress"]) +
  H("WHERE I AM HEADED") +
  T("I want to keep building and growing businesses that need a clear strategy and someone who will carry it out. I am open to client projects, employment and referrals. The + New button is the quickest way to start any of them.");

const CV_DOC = `<p class="cs-p"><a class="ab-btn" href="${CVFILE}" target="_blank" rel="noopener">Open CV</a> <a class="ab-btn" href="${CVFILE}" download="Olusesan-Josephs-CV.pdf">Download CV</a></p>` +
  `<figure class="cs-fig"><img src="./olusesan-josephs-cv-page-1.jpg" alt="CV page 1" loading="lazy"><figcaption>Page 1</figcaption></figure>` +
  `<figure class="cs-fig"><img src="./olusesan-josephs-cv-page-2.jpg" alt="CV page 2" loading="lazy"><figcaption>Page 2</figcaption></figure>`;

const ABOUT_PAGE = () => `<div class="ab"><div class="ab-hero"><img class="ab-ph" src="${PHOTO}" alt="Olusesan Josephs"><div class="ab-t"><div class="cs-k">ABOUT</div><h2 class="ab-n">Olusesan Josephs</h2><p class="cs-p">Marketing &amp; Growth Lead based in Lagos. I build customer acquisition, brand positioning and growth for businesses that need a clear strategy and someone to carry it out.</p>${CONTACT_CARD()}</div></div><h3>Documents</h3><div class="grid">${ROOT.filter((x) => x.about).map((x) => `<div class="card${S.sel === x.id ? " sel" : ""}" data-id="${x.id}"><div class="pv">${thumb(x)}</div><div class="ft">${ficon(x.type)}<span>${esc(x.name)}</span></div></div>`).join("")}</div></div>`;

/* Opportunity flow */
const OPP = [
  ["hire", "Hire me for a project", "For businesses, founders and individuals interested in engaging my services.", "Hire request"],
  ["job", "Discuss an employment opportunity", "For recruiters, hiring managers and organisations interested in employing me.", "Employment opportunity"],
  ["refer", "Refer me for an opportunity", "For people who want to recommend me for a job, contract, collaboration or professional gig.", "Referral"]
];
function closeNew() { const m = document.getElementById("md"); if (m) m.remove(); }
function openNew(type) {
  closeNew();
  const o = OPP.find((x) => x[0] === type);
  const m = document.createElement("div");
  m.id = "md"; m.className = "md-scrim";
  m.innerHTML = `<div class="md" role="dialog" aria-modal="true" aria-label="New opportunity"><div class="md-h"><span>${o ? esc(o[1]) : "How can I help?"}</span><button class="ibtn" data-md="x" aria-label="Close">${I.x}</button></div>` +
    (o ? `<form class="md-f" novalidate>
      <label>Your name<input name="n" autocomplete="name"></label>
      <label>Email address<input name="e" type="email" autocomplete="email"></label>
      <label>Organisation (if applicable)<input name="o" autocomplete="organization"></label>
      <label>${type === "refer" ? "Describe the opportunity and who it is with" : "Describe the opportunity"}<textarea name="d" rows="4"></textarea></label>
      <p class="md-m" id="mdm">Your email app will open with this message ready to send. Nothing is sent until you send it from your email app.</p>
      <div class="md-b"><button type="button" class="md-s" data-md="back">Back</button><button type="button" class="md-s" data-md="copy">Copy message</button><a class="md-p" id="mds" href="#">Open email</a></div></form>`
    : OPP.map((x) => `<button class="md-o" data-md="${x[0]}"><b>${x[1]}</b><span>${x[2]}</span></button>`).join("")) + `</div>`;
  document.body.appendChild(m);
  if (!o) return;
  const f = m.querySelector("form"), a = m.querySelector("#mds");
  const build = () => {
    const v = (k) => f.elements[k].value.trim();
    const subject = `[${o[3]}] ${v("n") || "Enquiry"}${v("o") ? " | " + v("o") : ""}`;
    const body = `Type: ${o[1]}\nName: ${v("n")}\nEmail: ${v("e")}\nOrganisation: ${v("o") || "Not provided"}\n\n${v("d")}`;
    return { subject, body, ok: !!(v("n") && /^\S+@\S+\.\S+$/.test(v("e")) && v("d")) };
  };
  const sync = () => { const r = build(); a.href = "mailto:" + CONTACT.email + "?subject=" + encodeURIComponent(r.subject) + "&body=" + encodeURIComponent(r.body); return r; };
  f.addEventListener("input", sync); sync();
  a.addEventListener("click", (e) => { if (!sync().ok) { e.preventDefault(); document.getElementById("mdm").textContent = "Please add your name, a valid email address and a short description first."; document.getElementById("mdm").classList.add("md-e"); } });
  m.querySelector('[data-md="copy"]').onclick = () => { const r = sync(); if (!r.ok) { document.getElementById("mdm").textContent = "Please add your name, a valid email address and a short description first."; return; } const t = "To: " + CONTACT.email + "\nSubject: " + r.subject + "\n\n" + r.body; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => { document.getElementById("mdm").textContent = "Message copied. Paste it into an email to " + CONTACT.email + "."; }, () => { document.getElementById("mdm").textContent = "Copying is not available here. Use Open email instead."; }); };
  f.elements.n.focus();
}
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-md],[data-vcard]"); if (!t) return;
  if (t.dataset.vcard) {
    const L = ["BEGIN:VCARD", "VERSION:3.0", "FN:Olusesan Josephs", "N:Josephs;Olusesan;;;", "TITLE:Marketing & Growth Lead", "TEL;TYPE=CELL:" + CONTACT.phone, "EMAIL;TYPE=INTERNET:" + CONTACT.email, "item1.URL:" + CONTACT.x, "item1.X-ABLabel:X"];
    if (CONTACT.linkedin) L.push("item2.URL:" + CONTACT.linkedin, "item2.X-ABLabel:LinkedIn");
    L.push("END:VCARD");
    const v = L.join("\r\n") + "\r\n";
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([v], { type: "text/vcard" })); a.download = "Olusesan-Josephs.vcf"; document.body.appendChild(a); a.click(); a.remove(); return;
  }
  const k = t.dataset.md;
  if (k === "x") closeNew(); else if (k === "back") openNew(); else if (k !== "copy") openNew(k);
});
document.addEventListener("click", (e) => { if (e.target.id === "md") closeNew(); });

/* ODX Labs */
const OX = ["1906138520369979469", "1924570948390338611", "1916962802540957876", "1926930351525392517"].map((id) => "https://x.com/pajoebc/status/" + id);
const OX_LINKS = UL(OX.map((u, i) => `<a href="${u}" target="_blank" rel="noopener">Original X post ${i + 1}</a>`));
const OX_CARD = `<div class="wc"><div class="wc-n">40%<span>+</span></div><div class="wc-l"></div><div class="wc-s wc-s1">INCREASE IN FOLLOWER ENGAGEMENT</div><div class="wc-s wc-s2">CONTENT, COMMUNITY AND THOUGHT LEADERSHIP</div></div>`;
const OX_DOC = `<figure class="cs-fig"><img src="./odx-labs-cover.svg" alt="ODX Labs, Marketing Ambassador" loading="lazy"></figure>` +
  H("PROJECT OVERVIEW") + `<h2 class="cs-h">Making blockchain make sense</h2>` +
  BX("ODX Labs", "Role: Marketing Ambassador<br>Engagement ended: January 2026") +
  OX_CARD +
  H("THE CHALLENGE") +
  T("Blockchain is hard to explain. The vocabulary is unfamiliar, the concepts are abstract, and a newcomer has little reason to trust a technology they cannot picture. For non-technical audiences, adoption starts with understanding and trust. Content that assumes technical knowledge loses them in the first line.") +
  H("MY APPROACH") +
  UL(["<b>Educational content.</b> I created content that explains blockchain concepts in plain language for people with no technical background.", "<b>Social campaigns.</b> I built campaigns on social media around those explanations.", "<b>Thought leadership.</b> I positioned myself as a clear voice on Web3 topics for a general audience.", "<b>Community conversations.</b> I took part in the discussions around the content and kept them going.", "<b>Web3 relationships.</b> I built relationships with Web3 communities and influencers to extend organic reach."]) +
  H("EXECUTION AND WORK SAMPLES") +
  T("Selected original posts from my X account, @pajoebc:") + OX_LINKS +
  H("COMMUNITY-LED AND WORD-OF-MOUTH MARKETING") +
  T("<b>What I did.</b> I used community engagement and word-of-mouth marketing to raise awareness, start conversations and strengthen organic distribution.") +
  T("<b>Why it works.</b> Education gives people a starting point, because a clear explanation is something they can respond to, question and repeat. Consistent conversation helps them understand and discuss what they have learned. Relationships with Web3 communities and influencers carry the message to people who would not have found it alone. When community members share what they learned and introduce others to the project, word-of-mouth becomes a distribution channel that grows with the community.") +
  H("RESULTS") +
  T("Follower engagement increased by more than 40%. It came from content, community conversations and thought-leadership positioning.") +
  H("MY CONTRIBUTION") +
  UL(["Created educational content and social campaigns that explained blockchain concepts to non-technical audiences.", "Increased follower engagement by more than 40% through content creation, community conversations and thought-leadership positioning.", "Built relationships with Web3 communities and influencers to extend organic reach.", "Used community engagement and word-of-mouth marketing to build awareness and organic distribution."]) +
  T("ODX Labs’ wider results belong to its whole team. This case study covers my role as Marketing Ambassador.") +
  H("KEY TAKEAWAY") +
  T("People spread what they understand. Education starts the conversation, community keeps it going, and the people in it do the distributing.");

const ROOT = [
  F("VirtiumStack", "Role: Lead | Growth & Marketing Strategist. A Growth & Influence Ecosystem: performance marketing, audience segmentation, advertising strategy, cold outreach, prospect research, email-list building, client acquisition and growth strategy.", [
    X("VirtiumStack Case Study", "doc", "VirtiumStack: Building a Growth & Influence Ecosystem.", { ph: false, html: CASE_V, img: "./virtiumstack-creative-02-spend-another-naira.jpg" }),
    F("Strategy", "Audience segmentation, client acquisition, growth strategy and targeting framework.", [
      X("Audience Segmentation Strategy", "doc", "How VirtiumStack turns audience research into practical advertising targeting.", { ph: false, html: D_SEG }),
      X("Client Acquisition Plan", "doc", "Research → Diagnose → Strategic Asset → Decision-Maker → Contact → Value → Conversation → Validate → Recommend.", { ph: false, html: D_CAP }),
      X("Growth Strategy", "doc", "The Growth & Influence Ecosystem: Diagnose → Prescribe → Execute.", { ph: false, html: D_GROW }),
      X("Audience Targeting Framework", "doc", "A seven-step framework based on the free Audience Targeting Template.", { ph: false, html: D_FRAME })]),
    F("Campaign Reports", "Audience Targeting Template campaign reporting.", [
      X("Campaign Reports", "sheet", "Excel workbook for the Audience Targeting Template campaign: campaign overview, performance analysis and data validation.", { ph: false, file: "./virtiumstack-campaign-reports.xlsx" }),
      X("Performance Marketing Report", "pdf", "Performance report on the Audience Targeting Template campaign.", { ph: false, file: "./virtiumstack-performance-marketing-report.pdf" })]),
    F("Outreach", "Cold outreach, email listings and prospect research.", [
      X("Cold Outreach Copy", "doc", "Research-led outreach structures, examples and follow-ups.", { ph: false, html: D_OUT }),
      X("Email Listings", "sheet", "Prospect listing template.", { ph: false, file: "./virtiumstack-email-listings.xlsx" }),
      X("Prospect Research", "doc", "The VirtiumStack prospect research methodology.", { ph: false, html: D_RES })]),
    F("Creative Works", "Advertising creatives for the Audience Targeting Template campaign.", [
      X("Audience Targeting Template | Creative Strategy", "doc", "Creative objective, four hooks, personas, rationale and testing.", { ph: false, html: D_CRE, img: "./" + VC[0][0] }),
      X("Creative 1: Wrong Audience", "img", "Hook: " + VC[0][1], { ph: false, img: "./" + VC[0][0] }),
      X("Creative 2: Spend Another Naira", "img", "Hook: " + VC[1][1], { ph: false, img: "./" + VC[1][0] }),
      X("Creative 3: Don’t Boost Another Post", "img", "Hook: " + VC[2][1], { ph: false, img: "./" + VC[2][0] }),
      X("Creative 4: Borrow Money for Ads", "img", "Hook: " + VC[3][1], { ph: false, img: "./" + VC[3][0] })]),
    X("virtiumstack.png", "img", "VirtiumStack brand image, taken from the Audience Targeting Template creatives.", { ph: false, img: "./virtiumstack.png" })
  ], { star: 1 }),
  F("Washr", "Role: Founder & Head of Marketing and Growth. Business building, marketing and growth, and a lead-generation calculator for a laundry pickup and delivery business in Lagos.", [
    X("Washr Case Study", "doc", "From a Lagos laundry pickup and delivery business to ₦3.8m+ generated in the first 60 days.", { ph: false, html: W_CASE, run: washrCounter, img: "./" + WC[2][0] }),
    F("Business Building", "Washr’s proposition, market validation and MVP.", [
      X("Business Overview", "doc", "The proposition, the market-validation survey and the MVP.", { ph: false, html: W_BUILD })]),
    F("Marketing & Growth", "Selected marketing creatives and the B2B sales groundwork.", [
      X("Marketing Overview", "doc", "Selected creative examples and the B2B groundwork.", { ph: false, html: W_MKT, img: "./" + WC[1][0] }),
      ...WC.map((c) => X(c[1].split(":")[0], "img", c[1], { ph: false, img: "./" + c[0] }))]),
    F("Lead Generation", "The Washr calculator: what it does, how it leads to the survey, and screenshots of the live tool.", [
      X("Calculator Overview", "doc", "How the calculator works and how it leads to the survey.", { ph: false, html: W_LEAD, img: "./" + WS[7][0] }),
      X("Washr Calculator (live)", "doc", "The live calculator. Open it to try it.", { ph: false, file: CALC }),
      F("Calculator Screenshots", "Screenshots of the live calculator, from landing page to survey form.", WS.map((s, i) => X("Calculator " + (i + 1) + ": " + s[1], "img", s[1], { ph: false, img: "./" + s[0] })))]),
    F("Results", "Documented results.", [
      X("Results Summary", "doc", "₦3.8m+ generated in the first 60 days. ₦0 spent on paid advertising.", { ph: false, html: W_RES }),
      X("Washr Case Study (PDF)", "pdf", "The Washr case study and supporting report.", { ph: false, file: "./washr-case-study.pdf" }),
      X("Washr Performance Figures", "sheet", "Revenue, paid advertising spend and business facts.", { ph: false, file: "./washr-performance-figures.xlsx" })]),
    X("washr.png", "img", "Washr brand image, taken from the original marketing creatives. No standalone logo file has been supplied.", { ph: false, img: "./washr.png" })
  ], { star: 1, banner: COUNTER }),
  F("Dowslakers", "Role: Marketing and Growth Consultant, Contract Engagement. Started September 2026. Online brand repositioning, online growth strategy, media development and marketing development.", [
    X("Dowslakers | Brand & Digital Growth Engagement", "doc", "Visual case study of the strategic scope and work developed during the engagement. No unverified performance results are claimed.", { ph: false, html: CASE, img: DP + PHOTOS[2][0] + ".jpg" }),
    F("Brand Positioning", "Premium brand positioning, customer definition, product architecture and messaging developed to strengthen Dowslakers’ identity in the Nigerian menswear market.", [
      X("Brand Positioning Strategy", "doc", "Establishing Dowslakers as a premium ready-made menswear brand, supported by higher-touch styling and tailoring services. Core positioning statement: “Dowslakers is a premium ready-made menswear brand serving ambitious Nigerian men who understand that personal presentation is part of professional presence.”", { ph: false }),
      X("Target Customer Profile", "doc", "The Ambitious Nigerian Man. Professionals, executives and entrepreneurs who value appearance, confidence and distinction.", { ph: false }),
      X("Brand Messaging Framework", "doc", "Communication centred on executive presence, premium identity and dressing with distinction.", { ph: false }),
      X("Product & Service Architecture", "doc", "Ready-made menswear as the core commercial offering, supported by bespoke tailoring, fabric sourcing, personal styling and fashion concierge services.", { ph: false })]),
    F("Growth Strategy", "Digital growth strategy, competitive intelligence, customer acquisition opportunities and conversion journey development for sustainable online growth.", [
      X("Digital Growth Strategy", "doc", "A structured framework connecting positioning, discovery, acquisition, conversion and customer retention. Strategic observation: Dowslakers already had an existing social and referral-led sales engine. The opportunity was to strengthen discoverability, develop an owned digital presence and create a more structured customer retention system.", { ph: false }),
      X("Competitive Intelligence", "doc", "Market review covering Mudi, Mai Atafo, Yomi Casual, David Wej, Kamsi Tcharles, Businessmen’s Closet, Habana, D&D and JohnnieFits.", { ph: false }),
      X("Customer Acquisition Strategy", "doc", "Channel strategy across Instagram, TikTok, Facebook, search and referrals.", { ph: false }),
      X("Digital Customer Journey", "doc", "Positioning → Search → Social → Website → Purchase → Experience → Retention → Advocacy.", { ph: false }),
      X("Website Opportunity Assessment", "doc", "Recommendations for an owned digital destination to improve discovery, credibility and purchase experience. This is a recommendation, not a completed website.", { ph: false })]),
    F("Media & Marketing", "Media development, visual content direction and marketing communication designed to strengthen Dowslakers’ premium brand identity and digital presence.", [
      X("Content & Media Strategy", "doc", "Content pillars, platform direction and storytelling approach.", { ph: false }),
      X("Visual Content Direction", "doc", "Product presentation, styling, composition and visual consistency.", { ph: false }),
      F("Photography & Product Assets", "A collection of selected Dowslakers product photographs and edited visuals.", [
    X(PHOTOS[0][1], "img", PHOTOS[0][2], { ph: false, img: DP + PHOTOS[0][0] + ".jpg" }),
    X(PHOTOS[1][1], "img", PHOTOS[1][2], { ph: false, img: DP + PHOTOS[1][0] + ".jpg" }),
    X(PHOTOS[2][1], "img", PHOTOS[2][2], { ph: false, img: DP + PHOTOS[2][0] + ".jpg" }),
    X(PHOTOS[3][1], "img", PHOTOS[3][2], { ph: false, img: DP + PHOTOS[3][0] + ".jpg" }),
    X(PHOTOS[4][1], "img", PHOTOS[4][2], { ph: false, img: DP + PHOTOS[4][0] + ".jpg" }),
    X(PHOTOS[5][1], "img", PHOTOS[5][2], { ph: false, img: DP + PHOTOS[5][0] + ".jpg" }),
    X(PHOTOS[6][1], "img", PHOTOS[6][2], { ph: false, img: DP + PHOTOS[6][0] + ".jpg" }),
    X(PHOTOS[7][1], "img", PHOTOS[7][2], { ph: false, img: DP + PHOTOS[7][0] + ".jpg" })
      ]),
      X("Social Media Development", "doc", "Instagram, TikTok and Facebook content direction.", { ph: false }),
      X("Brand Campaign Concepts", "doc", "Anniversary concepts, customer appreciation and brand storytelling.", { ph: false })]),
    X("dowslakers.png", "img", "Brand image from the supplied Dowslakers photography (nameplate detail). No official logo file was supplied.", { ph: false, img: "./dowslakers.png" })
  ], { star: 1 }),
  X("About Olusesan Josephs", "doc", "A professional profile: career, businesses, approach and direction.", { ph: false, html: ABOUT_DOC, img: PHOTO, about: 1 }),
  X("Olusesan Josephs | CV", "pdf", "Curriculum vitae. Open it to read or download it.", { ph: false, html: CV_DOC, img: "./olusesan-josephs-cv-page-1.jpg", about: 1 }),
  F("ODX Labs", "Role: Marketing Ambassador. Educational content, social campaigns and community-led marketing that made blockchain accessible to non-technical audiences. Engagement ended January 2026.", [
    X("ODX Labs Case Study", "doc", "Making blockchain make sense: follower engagement up more than 40% through content, community conversations and thought leadership.", { ph: false, html: OX_DOC, img: "./odx-labs-cover.svg" }),
    F("Work Samples", "Original X posts from @pajoebc created as Marketing Ambassador for ODX Labs.", OX.map((u, i) => X("Original X post " + (i + 1), "doc", "Original post by @pajoebc on X.", { ph: false, file: u })))
  ], { star: 1 })
];

/* ---------- helpers ---------- */
const $ = (id) => document.getElementById(id);
const I = {
  folder: '<svg viewBox="0 0 24 24"><path d="M10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z"/></svg>',
  home: '<svg viewBox="0 0 24 24"><path d="M12 5.69l5 4.5V18h-2v-6H9v6H7v-7.81l5-4.5M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3z"/></svg>',
  drive: '<svg viewBox="0 0 24 24"><path d="M19 3H5L1 10l4 7h14l4-7-4-7zM6.15 5h11.7l2.85 5H3.3l2.85-5zM6.3 15L4.57 12h14.86L17.7 15H6.3z" transform="translate(0 1)"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"/></svg>',
  user: '<svg viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0-6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 8c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4zm-6 4c.22-.72 3.31-2 6-2 2.7 0 5.8 1.29 6 2H6z"/></svg>',
  mail: '<svg viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>',
  x: '<svg class="ic" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>',
  chev: '<svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>',
  down: '<svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>'
};
const TYPES = {
  doc: ["Document", "#4285f4", "M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 14H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"],
  sheet: ["Spreadsheet", "#0f9d58", "M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 14h-3v3h-2v-3H8v-2h3v-3h2v3h3v2zm-3-7V3.5L18.5 9H13z"],
  pdf: ["PDF", "#ea4335", "M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm-1 1.5L18.5 9H13V3.5zM9 17H7v-5h2.2c1 0 1.8.7 1.8 1.7S10.2 15.400 9 15.400V17zm5 0h-2v-5h2c1.400 0 2.500 1 2.500 2.500S15.400 17 14 17z"],
  img: ["Image", "#d93025", "M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.500 12l4.500 6H5l3.500-4.500z"]
};
const ficon = (t, cls = "fi") => `<svg class="${cls}" viewBox="0 0 24 24" style="color:${TYPES[t][1]}"><path d="${TYPES[t][2]}"/></svg>`;
const icon = (x) => (x.kind === "folder" ? I.folder : ficon(x.type));
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const all = [];
(function walk(list, path) { list.forEach((x) => { x.path = path; all.push(x); if (x.kids) walk(x.kids, [...path, x.id]); }); })(ROOT, []);
const byId = (id) => all.find((x) => x.id === id);

/* ---------- state ---------- */
const S = { sec: "home", path: [], view: "grid", key: "name", dir: 1, q: "", type: "", sel: null, det: false };
try { S.view = localStorage.getItem("jd-view") || (innerWidth < 900 ? "grid" : "grid"); } catch (e) {}
const NAVS = [["home", "Home", I.home], ["drive", "My Drive", I.drive], ["recent", "Recent", I.clock], ["star", "Starred", I.star], ["about", "About me", I.user]];
const SIZE = (x) => (x.kind === "folder" ? "—" : x.ph ? "Placeholder" : "—");

function current() {
  let list;
  if (S.q) list = all.filter((x) => (x.name + " " + x.desc).toLowerCase().includes(S.q.toLowerCase()));
  else if (S.sec === "recent") list = all.filter((x) => x.kind === "file");
  else if (S.sec === "star") list = all.filter((x) => x.star);
  else if (S.sec === "home") list = ROOT;
  else { const p = S.path[S.path.length - 1]; list = p ? byId(p).kids : ROOT; }
  if (S.type) list = list.filter((x) => (S.type === "folder" ? x.kind === "folder" : x.type === S.type));
  return [...list].sort((a, b) => {
    if (a.kind !== b.kind) return a.kind === "folder" ? -1 : 1;
    const k = S.key === "mod" ? a.mod.localeCompare(b.mod) : a.name.localeCompare(b.name, undefined, { numeric: true });
    return k * S.dir;
  });
}

/* ---------- render ---------- */
function render() {
  $("nav").innerHTML = NAVS.map(([k, l, ic]) => `<button class="nav${S.sec === k && !S.q ? " on" : ""}" data-s="${k}">${ic}${l}</button>`).join("");
  const title = S.q ? "Search results" : { home: "Welcome to Josef’s Drive", recent: "Recent", star: "Starred", about: "About me" }[S.sec];
  let cr = "";
  if (S.sec === "drive" && !S.q) {
    cr = `<button data-p="-1">My Drive</button>` + S.path.map((id, i) => I.chev + `<button data-p="${i}">${esc(byId(id).name)}</button>`).join("");
  } else cr = `<button>${title}</button>`;
  $("crumb").innerHTML = cr;
  const types = [["", "Type"], ["folder", "Folders"], ["doc", "Documents"], ["sheet", "Spreadsheets"], ["pdf", "PDFs"], ["img", "Images"]];
  $("chips").innerHTML = types.slice(1).map(([k, l]) => `<button class="chip${S.type === k ? " on" : ""}" data-t="${k}">${l}</button>`).join("");
  $("sortLbl").textContent = S.key === "name" ? "Name" : "Last modified";
  $("dirIc").style.transform = S.dir < 0 ? "rotate(180deg)" : "";
  $("sortMenu").innerHTML = [["name", "Name"], ["mod", "Last modified"]].map(([k, l]) => `<button data-k="${k}" class="${S.key === k ? "on" : ""}">${l}</button>`).join("") + `<button data-d="1">${S.dir > 0 ? "Descending" : "Ascending"}</button>`;
  $("vList").classList.toggle("on", S.view === "list");
  $("vGrid").classList.toggle("on", S.view === "grid");
  $("infoBtn").classList.toggle("on", S.det);
  const list = current();
  const c = $("content");
  if (S.sec === "about" && !S.q) { c.innerHTML = ABOUT_PAGE(); renderDet(); return; }
  if (!list.length) { c.innerHTML = `<div class="empty">${S.q ? "No results for “" + esc(S.q) + "”" : "This folder is empty"}</div>`; renderDet(); return; }
  if (S.view === "grid") {
    const fo = list.filter((x) => x.kind === "folder"), fi = list.filter((x) => x.kind === "file");
    c.innerHTML = (fo.length ? `<h3>Folders</h3><div class="grid">${fo.map((x) => `<div class="fold${S.sel === x.id ? " sel" : ""}" data-id="${x.id}">${I.folder}<span>${esc(x.name)}</span></div>`).join("")}</div>` : "") +
      (fi.length ? `<h3>Files</h3><div class="grid">${fi.map((x) => `<div class="card${S.sel === x.id ? " sel" : ""}" data-id="${x.id}"><div class="pv">${thumb(x)}</div><div class="ft">${ficon(x.type)}<span>${esc(x.name)}</span></div></div>`).join("")}</div>` : "");
  } else {
    c.innerHTML = `<table class="list"><tr><th>Name</th><th class="hide-m">Owner</th><th class="hide-m">Last modified</th><th class="hide-m">File size</th></tr>${list.map((x) => `<tr class="r${S.sel === x.id ? " sel" : ""}" data-id="${x.id}"><td><div class="nm">${icon(x)}<span>${esc(x.name)}</span></div></td><td class="hide-m">me</td><td class="hide-m">${x.mod}</td><td class="hide-m">${SIZE(x)}</td></tr>`).join("")}</table>`;
  }
  const bf = S.sec === "drive" && !S.q && S.path.length === 1 && byId(S.path[0]).banner ? byId(S.path[0]) : null;
  if (bf) { const fresh = S.wb !== bf.id; S.wb = bf.id; c.insertAdjacentHTML("afterbegin", bf.banner); if (fresh) washrCounter(c); } else S.wb = null;
  renderDet();
}
function thumb(x) {
  if (x.img) return `<img src="${x.img}" alt="" style="max-width:100%;max-height:100%;object-fit:cover" onerror="this.outerHTML='${ficon(x.type, "").replace("<svg", "<svg width=56 height=56").replace(/'/g, "&#39;").replace(/"/g, "&quot;")}'">`;
  return `<div class="pg"><u></u><u></u><u></u><u></u><u></u><u></u></div>`;
}
function renderDet() {
  const d = $("det"), x = S.sel && byId(S.sel);
  d.classList.toggle("open", S.det && !!x);
  if (!S.det || !x) return;
  const loc = x.path.length ? "My Drive › " + x.path.map((id) => byId(id).name).join(" › ") : "My Drive";
  const sub = x.kind === "folder" ? `<h4>Contains</h4><p>${x.kids.map((k) => esc(k.name)).join("<br>")}</p>` : "";
  d.innerHTML = `<div class="dh">${x.kind === "folder" ? I.folder.replace("<svg", '<svg width="24" height="24" style="color:#5f6368"') : ficon(x.type, "fi")}<span>${esc(x.name)}</span><button class="ibtn" id="dx" aria-label="Close">${I.x}</button></div>
  <div class="dpv">${x.img ? `<img src="${x.img}" alt="" onerror="this.outerHTML='${icon(x).replace("<svg", "<svg width=64 height=64").replace(/'/g, "&#39;").replace(/"/g, "&quot;")}'">` : icon(x)}</div>
  <div class="db"><h4>About</h4><p>${esc(x.desc)}</p>${x.ph ? '<span class="ph">Placeholder, not yet supplied</span>' : ""}
  ${sub}<h4>Details</h4><dl><dt>Type</dt><dd>${x.kind === "folder" ? "Folder" : TYPES[x.type][0]}</dd><dt>Owner</dt><dd>Olusesan Josephs</dd><dt>Location</dt><dd>${esc(loc)}</dd><dt>Modified</dt><dd>${x.mod}</dd></dl></div>`;
  if (x.html) { d.querySelector(".dpv").remove(); d.querySelector(".db").outerHTML = '<div class="db cs">' + x.html + "</div>"; }
  if (x.run) x.run(d);
  if (x.file) d.querySelector(".db").insertAdjacentHTML("beforeend", `<h4>File</h4><p><a href="${x.file}" target="_blank" rel="noopener">Open ${esc(x.name)}</a></p>`);
  $("dx").onclick = () => { S.det = false; render(); };
}
function openDet(x) { S.sel = x.id; S.det = true; renderDet(); }

/* ---------- events ---------- */
const side = () => { $("side").classList.remove("open"); $("scrim").classList.remove("open"); };
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-s],[data-p],[data-t],[data-id],[data-k],[data-d]");
  if (!e.target.closest("#sortWrap")) $("sortMenu").classList.remove("open");
  if (!t) return;
  const g = (a) => t.getAttribute(a);
  if (g("data-s")) { S.sec = g("data-s"); S.path = []; S.q = ""; $("q").value = ""; S.type = ""; if (S.sec !== "about") { S.sel = null; S.det = false; } side(); }
  else if (g("data-p") !== null) { S.path = S.path.slice(0, +g("data-p") + 1); S.sel = null; }
  else if (g("data-t") !== null) S.type = S.type === g("data-t") ? "" : g("data-t");
  else if (g("data-k")) { S.key = g("data-k"); }
  else if (g("data-d")) S.dir *= -1;
  else if (g("data-id")) { S.sel = g("data-id"); S.det = true; }
  render();
});
document.addEventListener("dblclick", (e) => {
  const t = e.target.closest("[data-id]"); if (!t) return;
  const x = byId(t.dataset.id);
  if (x.kind === "folder") { S.sec = "drive"; S.q = ""; $("q").value = ""; S.path = [...x.path, x.id]; S.sel = null; S.det = false; render(); }
});
/* Single tap opens folders on touch screens; double click on desktop */
document.addEventListener("click", (e) => {
  if (!matchMedia("(pointer:coarse)").matches) return;
  const t = e.target.closest(".fold,tr.r"); if (!t) return;
  const x = byId(t.dataset.id);
  if (x.kind === "folder") { S.sec = "drive"; S.q = ""; $("q").value = ""; S.path = [...x.path, x.id]; S.sel = null; S.det = false; render(); }
});
$("sortBtn").onclick = (e) => { e.stopPropagation(); $("sortMenu").classList.toggle("open"); };
$("vList").onclick = () => { S.view = "list"; try { localStorage.setItem("jd-view", "list"); } catch (e) {} render(); };
$("vGrid").onclick = () => { S.view = "grid"; try { localStorage.setItem("jd-view", "grid"); } catch (e) {} render(); };
$("infoBtn").onclick = () => { if (!S.sel) S.sel = ROOT[3].id; S.det = !S.det; render(); };
$("aboutTop").onclick = () => { S.sec = "about"; render(); };
$("q").oninput = (e) => { S.q = e.target.value.trim(); S.sec = S.q ? "drive" : S.sec; render(); };
$("menuBtn").onclick = () => { $("side").classList.add("open"); $("scrim").classList.add("open"); };
$("scrim").onclick = side;
const newAction = () => { side(); openNew(); };
$("newBtn").onclick = newAction; $("fab").onclick = newAction;
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeNew(); S.det = false; side(); render(); } });
render();

/* Newsletter popup: opens 5 seconds after the interface is visible */
(function () {
  const FORM = "263336701654053", FORM_URL = "https://form.jotform.com/" + FORM;
  const get = () => { try { return sessionStorage.getItem("jd-nl"); } catch (e) { return null; } };
  const set = (v) => { try { sessionStorage.setItem("jd-nl", v); } catch (e) {} };
  let opened = false, prevFocus = null;
  function close(flag) {
    const m = document.getElementById("nl"); if (!m) return;
    m.remove(); document.removeEventListener("keydown", onKey); window.removeEventListener("message", onMsg);
    if (flag && get() !== "done") set(flag);
    if (prevFocus && prevFocus.focus) prevFocus.focus();
  }
  function onKey(e) { if (e.key === "Escape") close("closed"); }
  function onMsg(e) {
    if (e.origin !== "https://form.jotform.com" || typeof e.data !== "string") return;
    const a = e.data.split(":");
    if (a[0] === "setHeight" && (!a[2] || a[2] === FORM)) { const f = document.querySelector("#nl iframe"); if (f && +a[1] > 0) f.style.height = Math.min(+a[1], 520) + "px"; }
  }
  function open(tries) {
    if (opened || get()) return;
    if (document.getElementById("md") && tries < 3) { setTimeout(() => open(tries + 1), 5000); return; }
    opened = true; prevFocus = document.activeElement;
    const m = document.createElement("div"); m.id = "nl"; m.className = "nl-scrim";
    m.innerHTML = `<div class="nl" role="dialog" aria-modal="true" aria-labelledby="nlt" tabindex="-1"><button class="nl-x" aria-label="Close" type="button">${I.x}</button><h2 class="nl-t" id="nlt">Join my newsletter</h2><p class="nl-p">Want to work together on your marketing? Or just want practical insights on product marketing and performance marketing? Either way, leave your email address below.</p><div class="nl-f"><iframe title="Join my newsletter" src="${FORM_URL}" allow="clipboard-write"></iframe></div></div>`;
    document.body.appendChild(m);
    const box = m.firstChild, ifr = m.querySelector("iframe"); let loads = 0, ok = false;
    ifr.addEventListener("load", () => { ok = true; loads++; if (loads > 1) set("done"); });
    setTimeout(() => { if (!ok && document.getElementById("nl")) { const p = document.createElement("p"); p.className = "nl-e"; p.innerHTML = `The form could not load. <a href="${FORM_URL}" target="_blank" rel="noopener">Open it in a new tab</a>.`; m.querySelector(".nl-f").appendChild(p); } }, 10000);
    m.querySelector(".nl-x").addEventListener("click", () => close("closed"));
    m.addEventListener("click", (e) => { if (e.target === m) close("closed"); });
    document.addEventListener("keydown", onKey); window.addEventListener("message", onMsg);
    box.focus();
  }
  let started = false;
  const start = () => { if (started) return; started = true; setTimeout(() => open(0), 5000); };
  const intro = document.getElementById("intro");
  if (!intro || getComputedStyle(intro).display === "none") start();
  else {
    intro.addEventListener("animationend", (e) => { if (e.animationName === "introOut") start(); });
    intro.addEventListener("click", () => intro.classList.add("in-skip"));
    setTimeout(start, 2600);
  }
})();
