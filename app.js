// ===== DATA STORE =====
let animeList = JSON.parse(localStorage.getItem('cursedGearArsenal')) || [
{id:1,title:"Solo Leveling",status:"completed",totalEpisodes:12,watchedEpisodes:12,rewatchCount:3,startDate:"2024-01-06",finishDate:"2024-03-23",tier:"S",favoriteCharacter:"Sung Jin-Woo",notes:"THE SYSTEM. The shadow extraction ability is absolutely insane. Sung Jin-Woo's growth from weakest hunter to Shadow Monarch is the greatest power progression in anime history. The double dungeon arc changed everything.",coverUrl:"https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&h=600&fit=crop"},
{id:2,title:"Demon Slayer",status:"completed",totalEpisodes:55,watchedEpisodes:55,rewatchCount:2,startDate:"2023-04-15",finishDate:"2023-06-20",tier:"S",favoriteCharacter:"Inosuke Hashibira",notes:"The Sound Hashira vs Upper Rank Six battle was PEAK animation. Ufotable is unmatched. Inosuke's Beast Breathing is raw energy. The Entertainment District arc visuals were breathtaking.",coverUrl:"https://images.unsplash.com/photo-1541562232579-512a21360020?w=400&h=600&fit=crop"},
{id:3,title:"Fire Force",status:"watching",totalEpisodes:48,watchedEpisodes:32,rewatchCount:0,startDate:"2024-11-01",finishDate:"",tier:"A",favoriteCharacter:"Benimaru Shinmon",notes:"Benimaru's flames are on another level. The pyrokinetic combat system is so creative. Shinra's Adolla Burst and the Evangelist storyline is getting intense. Arthur's Excalibur delusions are hilarious.",coverUrl:"https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&h=600&fit=crop"},
{id:4,title:"Black Clover",status:"watching",totalEpisodes:170,watchedEpisodes:145,rewatchCount:1,startDate:"2023-08-10",finishDate:"",tier:"A",favoriteCharacter:"Asta",notes:"Asta's anti-magic is the most unique power system. The Black Bulls are the best found family in shonen. The Spade Kingdom arc was incredible. Yuno's wind spirit magic is beautiful.",coverUrl:"https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=400&h=600&fit=crop"},
{id:5,title:"Black Butler",status:"completed",totalEpisodes:46,watchedEpisodes:46,rewatchCount:1,startDate:"2023-02-01",finishDate:"2023-04-10",tier:"S",favoriteCharacter:"Sebastian Michaelis",notes:"The dark Victorian aesthetic is unmatched. Sebastian's demonic elegance, Ciel's cold determination. The Book of Circus arc was perfection. That gothic atmosphere hits different.",coverUrl:"https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&h=600&fit=crop"},
{id:6,title:"Seraph of the End",status:"planned",totalEpisodes:24,watchedEpisodes:0,rewatchCount:0,startDate:"",finishDate:"",tier:"B",favoriteCharacter:"Shinoa Hiiragi",notes:"Shinoa's cursed gear scythe combat looks insane from the clips I've seen. The vampire apocalypse setting is dark and intriguing. Need to start this soon.",coverUrl:"https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&h=600&fit=crop"},
{id:7,title:"Soul Eater",status:"planned",totalEpisodes:51,watchedEpisodes:0,rewatchCount:0,startDate:"",finishDate:"",tier:"A",favoriteCharacter:"Maka Albarn",notes:"Maka's scythe mastery with Soul is iconic. The soul resonance concept is so cool. That gothic art style with the sun and moon is unforgettable. Death the Kid's symmetry obsession is hilarious.",coverUrl:"https://images.unsplash.com/photo-1514539079130-25950c84af65?w=400&h=600&fit=crop"},
{id:8,title:"RWBY",status:"watching",totalEpisodes:106,watchedEpisodes:45,rewatchCount:0,startDate:"2024-09-15",finishDate:"",tier:"A",favoriteCharacter:"Ruby Rose",notes:"Ruby's Crescent Rose gun-scythe is the most creative weapon design ever. The red/black color scheme, the rose petals, the recoil jumps - everything about her combat is perfection. Monty Oum was a legend.",coverUrl:"https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=400&h=600&fit=crop"}
];

let currentFilter = 'all';
let selectedTier = '';
let editingId = null;

const coverUrls = [
"https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&h=600&fit=crop",
"https://images.unsplash.com/photo-1541562232579-512a21360020?w=400&h=600&fit=crop",
"https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&h=600&fit=crop",
"https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=400&h=600&fit=crop",
"https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&h=600&fit=crop",
"https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&h=600&fit=crop",
"https://images.unsplash.com/photo-1514539079130-25950c84af65?w=400&h=600&fit=crop",
"https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=400&h=600&fit=crop",
"https://images.unsplash.com/photo-1635322966219-b75ed372eb01?w=400&h=600&fit=crop",
"https://images.unsplash.com/photo-1614726365723-49cfae9278b7?w=400&h=600&fit=crop"
];

const statusConfig = {
watching:{class:'status-watching',label:'ACTIVATED'},
completed:{class:'status-completed',label:'CONQUERED'},
planned:{class:'status-planned',label:'DORMANT'},
onhold:{class:'status-onhold',label:'STASIS'},
dropped:{class:'status-onhold',label:'BROKEN'}
};

const tierConfig = {S:'tier-s',A:'tier-a',B:'tier-b',C:'tier-b',D:'tier-b'};

function saveData(){localStorage.setItem('cursedGearArsenal',JSON.stringify(animeList))}

function updateStats(){
document.getElementById('stat-total').textContent = animeList.length;
document.getElementById('stat-watching').textContent = animeList.filter(a=>a.status==='watching').length;
document.getElementById('stat-completed').textContent = animeList.filter(a=>a.status==='completed').length;
document.getElementById('stat-stier').textContent = animeList.filter(a=>a.tier==='S').length;
}

function renderCards(){
const grid = document.getElementById('anime-grid');
let filtered = currentFilter === 'all' ? animeList : animeList.filter(a=>a.status===currentFilter);

if(filtered.length===0){
grid.innerHTML = '<div class="empty-state"><div class="empty-icon">&#x2694;</div><div class="empty-title">NO GEAR DETECTED</div><div class="empty-text">Summon new gear to expand your arsenal</div></div>';
return;
}

grid.innerHTML = filtered.map(anime=>{
const status = statusConfig[anime.status];
const tierClass = tierConfig[anime.tier] || 'tier-b';
const progress = anime.totalEpisodes>0 ? Math.round((anime.watchedEpisodes/anime.totalEpisodes)*100) : 0;
const cover = anime.coverUrl || coverUrls[anime.id % coverUrls.length];

return '<div class="anime-card" onclick="openDetailModal('+anime.id+')">'+
'<div class="card-inner">'+
'<div class="card-image-container">'+
'<img src="'+cover+'" class="card-image" alt="'+anime.title+'">'+
'<div class="slash-overlay"><div class="slash-line"></div><div class="slash-line-2"></div></div>'+
'<div class="energy-bleed"></div>'+
'<div class="petal"></div><div class="petal"></div><div class="petal"></div>'+
'<div class="petal"></div><div class="petal"></div><div class="petal"></div>'+
'<div class="power-ring"></div><div class="power-ring-2"></div>'+
'<div class="status-badge '+status.class+'">'+status.label+'</div>'+
'</div>'+
'<div class="card-info">'+
'<div class="card-title">'+anime.title+'</div>'+
'<div class="card-meta">'+
'<div class="card-episodes">EP <span>'+anime.watchedEpisodes+'</span> / '+(anime.totalEpisodes || '?')+'</div>'+
'<div class="card-tier '+tierClass+'">'+anime.tier+'-TIER</div>'+
'</div>'+
'<div class="progress-container"><div class="progress-bar" style="width:'+progress+'%"></div></div>'+
'<div class="progress-text"><span>'+progress+'% COMPLETE</span><span>'+(anime.rewatchCount>0 ? anime.rewatchCount+'x REWATCH' : '')+'</span></div>'+
'</div>'+
'<div class="card-hover-info">'+
'<div class="hover-stats">'+
'<div class="hover-stat"><div class="hover-stat-label">Status</div><div class="hover-stat-value green">'+status.label+'</div></div>'+
'<div class="hover-stat"><div class="hover-stat-label">Tier</div><div class="hover-stat-value red">'+anime.tier+'-TIER</div></div>'+
'<div class="hover-stat"><div class="hover-stat-label">Rewatches</div><div class="hover-stat-value amber">'+anime.rewatchCount+'x</div></div>'+
'<div class="hover-stat"><div class="hover-stat-label">Started</div><div class="hover-stat-value">'+(anime.startDate || 'N/A')+'</div></div>'+
'</div>'+
'<div class="hover-fav-char"><div class="hover-fav-char-label">Favorite Warrior</div><div class="hover-fav-char-value">'+(anime.favoriteCharacter || 'Unknown')+'</div></div>'+
'</div>'+
'</div>'+
'</div>';
}).join('');
}

function filterAnime(filter){
currentFilter = filter;
document.querySelectorAll('.filter-tab').forEach(tab=>{
tab.classList.toggle('active',tab.dataset.filter===filter);
});
renderCards();
}

function openAddModal(){
editingId = null;
document.getElementById('add-form').reset();
selectedTier = '';
document.querySelectorAll('.tier-option').forEach(t=>{t.className='tier-option';});
document.getElementById('add-modal').classList.add('active');
}

function closeAddModal(){document.getElementById('add-modal').classList.remove('active');}

function selectTier(el){
document.querySelectorAll('.tier-option').forEach(t=>{t.className='tier-option';});
selectedTier = el.dataset.tier;
el.classList.add('selected-'+selectedTier.toLowerCase());
}

function submitAnime(){
const title = document.getElementById('anime-title').value;
if(!title){alert('Gear name is required!');return;}

const anime = {
id: editingId || Date.now(),
title: title,
status: document.getElementById('anime-status').value,
totalEpisodes: parseInt(document.getElementById('anime-total-eps').value) || 0,
watchedEpisodes: parseInt(document.getElementById('anime-watched-eps').value) || 0,
rewatchCount: parseInt(document.getElementById('anime-rewatch').value) || 0,
startDate: document.getElementById('anime-start').value,
finishDate: document.getElementById('anime-finish').value,
tier: selectedTier || 'B',
favoriteCharacter: document.getElementById('anime-fav-char').value,
notes: document.getElementById('anime-notes').value,
coverUrl: coverUrls[Math.floor(Math.random()*coverUrls.length)]
};

if(editingId){
const idx = animeList.findIndex(a=>a.id===editingId);
if(idx!==-1) animeList[idx] = {...animeList[idx],...anime,id:editingId};
}else{
animeList.push(anime);
}

saveData();
updateStats();
renderCards();
closeAddModal();
}

function openDetailModal(id){
const anime = animeList.find(a=>a.id===id);
if(!anime) return;

const status = statusConfig[anime.status];
const progress = anime.totalEpisodes>0 ? Math.round((anime.watchedEpisodes/anime.totalEpisodes)*100) : 0;
const cover = anime.coverUrl || coverUrls[anime.id % coverUrls.length];

let html = '<div class="detail-header">'+
'<img src="'+cover+'" alt="'+anime.title+'">'+
'<div class="detail-header-overlay"></div>'+
'<div class="detail-title-section">'+
'<div class="detail-title">'+anime.title+'</div>'+
'<div class="detail-subtitle">'+status.label+' // '+anime.tier+'-TIER GEAR</div>'+
'</div></div>'+
'<div class="detail-body">'+
'<div class="detail-grid">'+
'<div class="detail-stat-box"><div class="detail-stat-label">Episodes</div><div class="detail-stat-value green">'+anime.watchedEpisodes+' / '+(anime.totalEpisodes || '?')+'</div></div>'+
'<div class="detail-stat-box"><div class="detail-stat-label">Progress</div><div class="detail-stat-value red">'+progress+'%</div></div>'+
'<div class="detail-stat-box"><div class="detail-stat-label">Rewatches</div><div class="detail-stat-value amber">'+anime.rewatchCount+'x</div></div>'+
'<div class="detail-stat-box"><div class="detail-stat-label">Started</div><div class="detail-stat-value purple">'+(anime.startDate || 'N/A')+'</div></div>'+
'<div class="detail-stat-box"><div class="detail-stat-label">Finished</div><div class="detail-stat-value purple">'+(anime.finishDate || 'N/A')+'</div></div>'+
'<div class="detail-stat-box"><div class="detail-stat-label">Power Tier</div><div class="detail-stat-value red">'+anime.tier+'-TIER</div></div>'+
'</div>'+
'<div class="detail-section"><div class="detail-section-title">Favorite Warrior</div>'+
'<div class="detail-notes" style="color:var(--amber);font-family:Cinzel,serif;font-size:18px;font-weight:700;text-shadow:0 0 10px rgba(255,149,0,0.3)">'+(anime.favoriteCharacter || 'Not specified')+'</div></div>'+
'<div class="detail-section"><div class="detail-section-title">Battle Notes</div>'+
'<div class="detail-notes">'+(anime.notes || 'No notes recorded.')+'</div></div>'+
'</div>'+
'<div class="detail-actions">'+
'<button class="btn-edit" onclick="editAnime('+anime.id+')">MODIFY GEAR</button>'+
'<button class="btn-delete" onclick="deleteAnime('+anime.id+')">DISMANTLE GEAR</button>'+
'</div>';

document.getElementById('detail-content').innerHTML = html;
document.getElementById('detail-modal').classList.add('active');
}

function closeDetailModal(){document.getElementById('detail-modal').classList.remove('active');}

function editAnime(id){
closeDetailModal();
const anime = animeList.find(a=>a.id===id);
if(!anime) return;

editingId = id;
document.getElementById('anime-title').value = anime.title;
document.getElementById('anime-status').value = anime.status;
document.getElementById('anime-total-eps').value = anime.totalEpisodes;
document.getElementById('anime-watched-eps').value = anime.watchedEpisodes;
document.getElementById('anime-rewatch').value = anime.rewatchCount;
document.getElementById('anime-start').value = anime.startDate;
document.getElementById('anime-finish').value = anime.finishDate;
document.getElementById('anime-fav-char').value = anime.favoriteCharacter || '';
document.getElementById('anime-notes').value = anime.notes || '';

selectedTier = anime.tier;
document.querySelectorAll('.tier-option').forEach(t=>{
t.className = 'tier-option';
if(t.dataset.tier === anime.tier) t.classList.add('selected-'+anime.tier.toLowerCase());
});

document.getElementById('add-modal').classList.add('active');
}

function deleteAnime(id){
if(!confirm('Are you sure you want to dismantle this gear? This action cannot be undone.')) return;
animeList = animeList.filter(a=>a.id!==id);
saveData();
updateStats();
renderCards();
closeDetailModal();
}

// ===== PARTICLE SYSTEM =====
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let mouseX = 0, mouseY = 0;

function resizeCanvas(){
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize',resizeCanvas);

document.addEventListener('mousemove',e=>{
mouseX = e.clientX;
mouseY = e.clientY;
});

class Particle{
constructor(){
this.x = Math.random()*canvas.width;
this.y = Math.random()*canvas.height;
this.size = Math.random()*2+0.5;
this.speedX = (Math.random()-0.5)*0.5;
this.speedY = (Math.random()-0.5)*0.5;
this.opacity = Math.random()*0.5+0.1;
this.color = Math.random()>0.6 ? '255,26,26' : Math.random()>0.3 ? '0,255,136' : '157,78,221';
}
update(){
this.x += this.speedX;
this.y += this.speedY;
const dx = mouseX - this.x;
const dy = mouseY - this.y;
const dist = Math.sqrt(dx*dx+dy*dy);
if(dist<150){
this.x -= dx*0.01;
this.y -= dy*0.01;
}
if(this.x<0 || this.x>canvas.width) this.speedX *= -1;
if(this.y<0 || this.y>canvas.height) this.speedY *= -1;
}
draw(){
ctx.beginPath();
ctx.arc(this.x,this.y,this.size,0,Math.PI*2);
ctx.fillStyle = 'rgba('+this.color+','+this.opacity+')';
ctx.fill();
}
}

for(let i=0;i<100;i++) particles.push(new Particle());

function animateParticles(){
ctx.clearRect(0,0,canvas.width,canvas.height);
particles.forEach(p=>{p.update();p.draw();});
for(let i=0;i<particles.length;i++){
for(let j=i+1;j<particles.length;j++){
const dx = particles[i].x-particles[j].x;
const dy = particles[i].y-particles[j].y;
const dist = Math.sqrt(dx*dx+dy*dy);
if(dist<100){
ctx.beginPath();
ctx.moveTo(particles[i].x,particles[i].y);
ctx.lineTo(particles[j].x,particles[j].y);
ctx.strokeStyle = 'rgba(255,26,26,'+(0.1*(1-dist/100))+')';
ctx.stroke();
}
}
}
requestAnimationFrame(animateParticles);
}
animateParticles();

// ===== INIT =====
updateStats();
renderCards();