// Personalized Valentine page script
(function(){
  const typeEl = document.getElementById('typewriter');
  const surpriseBtn = document.getElementById('surpriseBtn');
  const toggleHeartsBtn = document.getElementById('toggleHearts');
  const poemModal = document.getElementById('poemModal');
  const closePoem = document.getElementById('closePoem');
  const bigHeart = document.getElementById('bigHeart');
  const poemText = document.getElementById('poemText');
  const proposeYes = document.getElementById('proposeYes');
  const proposeMaybe = document.getElementById('proposeMaybe');
  const proposeNo = document.getElementById('proposeNo');
  const proposalResult = document.getElementById('proposalResult');
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext && canvas.getContext('2d');
  let heartsOn = true;

  // Rotating romantic lines
  const lines = [
    "To Shree — you make every day brighter.",
    "Your laugh is my favourite song.",
    "With you, ordinary moments feel like magic.",
    "If I had a flower for every time I thought of you, I'd walk forever in my garden.",
    "Every beat of my heart whispers your name, Shree — I love you beyond words."
  ];

  let lineIndex = 0;
  function typeLine(text, cb){
    typeEl.textContent = '';
    let k = 0;
    function step(){
      if(k <= text.length){
        typeEl.textContent = text.slice(0, k++);
        setTimeout(step, 36 + (k>20?6:0));
      } else {
        setTimeout(cb, 1600);
      }
    }
    step();
  }

  function cycle(){
    typeLine(lines[lineIndex], ()=>{
      lineIndex = (lineIndex+1) % lines.length;
      cycle();
    });
  }
  cycle();

  // Floating hearts generator
  function makeHeart(x){
    if(!heartsOn) return;
    const h = document.createElement('div');
    h.className = 'floating-heart';
    const size = 18 + Math.round(Math.random()*42);
    h.style.width = size+'px';
    h.style.height = size+'px';
    h.style.left = (x || (20+Math.random()*80)) + '%';
    h.style.bottom = '-8%';
    h.style.opacity = (0.6 + Math.random()*0.4).toFixed(2);
    h.style.transition = 'transform 0.2s linear';
    h.style.animation = 'floatUp ' + (6 + Math.random()*6) + 's linear forwards';
    document.body.appendChild(h);
    setTimeout(()=>h.remove(), 16000);
  }

  // create a few hearts at start
  for(let n=0;n<6;n++) setTimeout(()=>makeHeart(), n*300);

  // click surprise -> burst hearts + confetti
  surpriseBtn.addEventListener('click', ()=>{
    for(let j=0;j<18;j++) setTimeout(()=>makeHeart(5+Math.random()*90), j*40);
    fireConfetti();
  });

  // clicking the big heart triggers a loving burst and opens a longer note
  function heartLoveAction(){
    for(let j=0;j<30;j++) setTimeout(()=>makeHeart(5+Math.random()*90), j*28);
    fireConfetti();
    poemText.textContent = "Shree — every beat of my heart whispers your name. You are my home, my joy, my forever. I love you beyond words.";
    poemModal.hidden = false;
  }

  bigHeart.addEventListener('click', ()=> heartLoveAction());
  bigHeart.addEventListener('keydown', (e)=>{ if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); heartLoveAction(); } });

  toggleHeartsBtn.addEventListener('click', ()=>{
    heartsOn = !heartsOn;
    toggleHeartsBtn.textContent = heartsOn? 'Toggle Hearts' : 'Hearts Off';
  });

  // keyboard shortcuts
  window.addEventListener('keydown', (e)=>{
    if(e.key === 'h' || e.key === 'H'){
      heartsOn = !heartsOn; toggleHeartsBtn.textContent = heartsOn? 'Toggle Hearts' : 'Hearts Off';
    }
    if(e.key === 'Enter'){
      // Enter triggers surprise when not focused on input
      if(document.activeElement === document.body || document.activeElement === document.documentElement) surpriseBtn.click();
    }
    if(e.key === 'l' || e.key === 'L'){
      poemModal.hidden = false;
    }
  });

  // Proposal handlers
  function disableProposalButtons(){ proposeYes.disabled = proposeMaybe.disabled = proposeNo.disabled = true; }

  proposeYes.addEventListener('click', ()=>{
    disableProposalButtons();
    proposalResult.textContent = 'She said YES! 💍 🎉';
    for(let i=0;i<40;i++) setTimeout(()=>makeHeart(5+Math.random()*90), i*30);
    fireConfetti();
    // show overlay
    const ov = document.createElement('div'); ov.className='celebrate-overlay';
    const t = document.createElement('div'); t.className='celebrate-text'; t.textContent='YES!';
    ov.appendChild(t); document.body.appendChild(ov);
    setTimeout(()=>ov.remove(), 2200);
  });

  proposeMaybe.addEventListener('click', ()=>{
    // hide maybe and no, emphasize yes and show big banner
    proposeMaybe.style.display = 'none';
    proposeNo.style.display = 'none';
    proposeYes.classList.add('emphasize');
    proposalResult.textContent = '';
    const banner = document.createElement('div'); banner.className = 'big-proposal-banner'; banner.textContent = 'Yes — marry you';
    document.body.appendChild(banner);
    setTimeout(()=>{ banner.remove(); }, 4200);
  });

  proposeNo.addEventListener('click', ()=>{
    // hide maybe and no, emphasize yes and show big banner
    proposeMaybe.style.display = 'none';
    proposeNo.style.display = 'none';
    proposeYes.classList.add('emphasize');
    proposalResult.textContent = '';
    const banner = document.createElement('div'); banner.className = 'big-proposal-banner'; banner.textContent = 'Yes — marry you';
    document.body.appendChild(banner);
    setTimeout(()=>{ banner.remove(); }, 4200);
  });

  // poem modal
  closePoem.addEventListener('click', ()=> poemModal.hidden = true);
  // show poem occasionally when user clicks title
  document.querySelector('.title').addEventListener('click', ()=>{ poemModal.hidden = false });

  // sparkles on mousemove
  let lastSpark = 0;
  window.addEventListener('mousemove', (e)=>{
    const now = Date.now(); if(now - lastSpark < 60) return; lastSpark = now;
    const s = document.createElement('div'); s.className='sparkle';
    s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px';
    s.style.width = (6 + Math.random()*10) + 'px'; s.style.height = s.style.width;
    document.body.appendChild(s);
    setTimeout(()=>s.remove(), 900);
  });

  // gentle background heart drops every few seconds
  setInterval(()=>{ if(heartsOn) makeHeart(); }, 900);

  // Simple confetti (canvas) — lightweight
  function resizeCanvas(){ canvas.width = innerWidth; canvas.height = innerHeight }
  window.addEventListener('resize', resizeCanvas); resizeCanvas();

  function fireConfetti(){
    if(!ctx) return;
    const pieces = [];
    const colors = ['#ff4d6d','#ffb1c1','#ffd9e5','#ff6f9c'];
    for(let i=0;i<120;i++){
      pieces.push({x:innerWidth/2,y:innerHeight/2+20,vx:(Math.random()-0.5)*8,vy:(Math.random()*-10)-2,ang:Math.random()*360,vel:Math.random()*0.03+0.02,color:colors[i%colors.length],size:4+Math.random()*8});
    }
    let t=0;
    const id = setInterval(()=>{
      t+=1;
      ctx.clearRect(0,0,innerWidth,innerHeight);
      pieces.forEach(p=>{
        p.x += p.vx; p.y += p.vy; p.vy += 0.35; p.ang += p.vel*10;
        ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.ang);
        ctx.fillStyle = p.color; ctx.fillRect(-p.size/2,-p.size/2,p.size,p.size);
        ctx.restore();
      });
      if(t>80){ clearInterval(id); ctx.clearRect(0,0,innerWidth,innerHeight) }
    },16);
  }

})();
