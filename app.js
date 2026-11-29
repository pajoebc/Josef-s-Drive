const projects = [
  {
    id:"virtiumstack", name:"VirtiumStack", folder:["featured","performance","growth","ventures"],
    category:"Performance marketing", icon:"↗", tone:"tone-blue",
    summary:"Audience strategy, paid acquisition and outbound systems.",
    tags:["Performance marketing","Audience segmentation","Cold outreach","Email list building"],
    role:"Growth and marketing strategy",
    overview:"A collection of work spanning paid campaign execution, audience research and outbound communication for VirtiumStack.",
    scope:["Performance marketing campaign planning and execution","Audience segmentation across distinct business and professional groups","Cold outreach copywriting","Building an email list through a lead-magnet approach"],
    approach:"The work connects audience understanding with practical acquisition activity. Segments and messaging are shaped around the needs and context of the people being reached.",
    evidence:"Campaign performance and lead outcomes will be documented with supporting screenshots and verified figures. Add campaign dates, spend and final lead counts before publication."
  },
  {
    id:"washr", name:"Washr", folder:["featured","growth","ventures"],
    category:"Business building & growth", icon:"✳", tone:"tone-green",
    summary:"Building a laundry service, shaping its marketing and creating a lead-generation tool.",
    tags:["Business building","Marketing & growth","DTM strategy","Calculator lead magnet"],
    role:"Founder & Head of Marketing and Growth",
    overview:"Washr is a laundry pickup and delivery venture. This case study covers the work of building the business and developing its marketing and growth activity.",
    scope:["Business building and go-to-market activity","Marketing and growth strategy","DTM strategy","Calculator implementation as a lead-magnet strategy"],
    approach:"The case study will explain how the calculator was designed to attract and engage prospective customers, what problem it addresses and how it fits into the wider acquisition journey.",
    evidence:"Washr generated ₦3.8 million in its first 60 days. This is a business performance figure, not a claim that all revenue was directly attributed to a single marketing activity."
  },
  {
    id:"dowslakers", name:"Dowslakers", folder:["featured","growth","brand"],
    category:"Brand & online growth", icon:"◇", tone:"tone-amber",
    summary:"Online brand repositioning and the development of a stronger digital growth direction.",
    tags:["Brand repositioning","Online growth","Media development","Marketing development"],
    role:"Marketing and growth consultant",
    overview:"A contract engagement focused on strengthening Dowslakers' online brand presence and developing its digital growth direction.",
    scope:["Online brand repositioning","Online growth strategy","Media development","Marketing development"],
    approach:"The work centres on clarifying the brand's online presentation, understanding its intended audience and developing a more coherent media and marketing direction.",
    evidence:"This engagement is ongoing. Specific deliverables, approved brand assets and measurable outcomes will be added as they are confirmed."
  }
];

const grid = document.getElementById("projectGrid");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");
const resultCount = document.getElementById("resultCount");
const currentFolder = document.getElementById("currentFolder");
const sectionTitle = document.getElementById("sectionTitle");
const panel = document.getElementById("previewPanel");
const overlay = document.getElementById("overlay");
const previewContent = document.getElementById("previewContent");
let activeFolder = "all";
let viewMode = "grid";

function cardMarkup(p){
  return `<button class="project-card" data-project="${p.id}" aria-label="Open ${p.name} project">
    <div class="card-top"><span class="file-icon ${p.tone}">${p.icon}</span><span class="card-menu">···</span></div>
    <h3>${p.name}</h3><p>${p.summary}</p>
    <div class="tag-row">${p.tags.slice(0,2).map(t=>`<span class="tag">${t}</span>`).join("")}</div>
    <div class="card-foot"><strong>${p.category}</strong><span>Open ↗</span></div>
  </button>`;
}
function render(){
  const q = searchInput.value.trim().toLowerCase();
  const filtered = projects.filter(p=>{
    const folderMatch = activeFolder==="all" || p.folder.includes(activeFolder);
    const haystack = [p.name,p.category,p.summary,p.role,p.overview,...p.tags,...p.scope].join(" ").toLowerCase();
    return folderMatch && (!q || haystack.includes(q));
  });
  grid.innerHTML = filtered.map(cardMarkup).join("");
  grid.classList.toggle("list-mode",viewMode==="list");
  emptyState.hidden = filtered.length>0;
  resultCount.textContent = `${filtered.length} ${filtered.length===1?"project":"projects"}`;
  grid.querySelectorAll("[data-project]").forEach(btn=>btn.addEventListener("click",()=>openProject(btn.dataset.project)));
}
function setFolder(folder,label){
  activeFolder=folder;
  document.querySelectorAll(".nav-item[data-folder]").forEach(b=>b.classList.toggle("active",b.dataset.folder===folder));
  currentFolder.textContent=label;
  sectionTitle.textContent=folder==="all"?"Selected projects":label;
  document.getElementById("sidebar").classList.remove("open");
  render();
}
function openProject(id){
  const p=projects.find(x=>x.id===id); if(!p)return;
  document.getElementById("previewType").textContent=`PROJECT FILE  /  ${p.category.toUpperCase()}`;
  previewContent.innerHTML=`
    <div class="preview-icon ${p.tone}">${p.icon}</div>
    <h2>${p.name}</h2><p class="preview-subtitle">${p.summary}</p>
    <div class="preview-tags">${p.tags.map(t=>`<span class="tag">${t}</span>`).join("")}</div>
    <section class="preview-section"><h3>Role</h3><p>${p.role}</p></section>
    <section class="preview-section"><h3>Project overview</h3><p>${p.overview}</p></section>
    <section class="preview-section"><h3>Scope of work</h3><ul>${p.scope.map(s=>`<li>${s}</li>`).join("")}</ul></section>
    <section class="preview-section"><h3>Approach</h3><p>${p.approach}</p></section>
    <section class="preview-section"><h3>Evidence & outcomes</h3><div class="metric-note">${p.evidence}</div></section>
    <section class="preview-section"><h3>More project material</h3><p>Campaign visuals, working documents and supporting evidence will be added to this project file as they are approved for publication.</p></section>`;
  panel.classList.add("open"); overlay.classList.add("open"); panel.setAttribute("aria-hidden","false");
  document.body.style.overflow="hidden";
}
function closeProject(){panel.classList.remove("open");overlay.classList.remove("open");panel.setAttribute("aria-hidden","true");document.body.style.overflow="";}
document.querySelectorAll(".nav-item[data-folder]").forEach(b=>b.addEventListener("click",()=>setFolder(b.dataset.folder,b.textContent.trim())));
document.getElementById("homeButton").addEventListener("click",()=>setFolder("all","All projects"));
document.getElementById("gridView").addEventListener("click",()=>{viewMode="grid";document.getElementById("gridView").classList.add("active");document.getElementById("listView").classList.remove("active");render();});
document.getElementById("listView").addEventListener("click",()=>{viewMode="list";document.getElementById("listView").classList.add("active");document.getElementById("gridView").classList.remove("active");render();});
searchInput.addEventListener("input",render);
document.getElementById("clearSearch").addEventListener("click",()=>{searchInput.value="";render();});
document.getElementById("closePreview").addEventListener("click",closeProject);
overlay.addEventListener("click",closeProject);
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeProject();closeProfile();}if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();searchInput.focus();}});
const profileModal=document.getElementById("profileModal");
function openProfile(){profileModal.classList.add("open");profileModal.setAttribute("aria-hidden","false");}
function closeProfile(){profileModal.classList.remove("open");profileModal.setAttribute("aria-hidden","true");}
document.getElementById("aboutShortcut").addEventListener("click",openProfile);
document.getElementById("aboutNav").addEventListener("click",()=>{openProfile();document.getElementById("sidebar").classList.remove("open");});
document.getElementById("aboutOpen").addEventListener("click",openProfile);
document.getElementById("closeModal").addEventListener("click",closeProfile);
profileModal.addEventListener("click",e=>{if(e.target===profileModal)closeProfile();});
document.getElementById("contactNav").addEventListener("click",()=>{document.getElementById("contactSection").scrollIntoView({behavior:"smooth"});document.getElementById("sidebar").classList.remove("open");});
document.getElementById("modalContact").addEventListener("click",closeProfile);
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
render();
