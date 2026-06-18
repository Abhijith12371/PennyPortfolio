// JavaScript Logic - Sri Lasya Pasumarthi UI/UX Portfolio

// Tab Management
const tabNames = ['home-tab', 'about-tab', 'skills-tab'];
let currentTabIdx = 0;

function switchWindowTab(tabId) {
  // Hide all tabs
  document.querySelectorAll('.window-tab-content').forEach(tab => {
    tab.classList.remove('active');
  });
  
  // Show target tab
  const activeTab = document.getElementById(tabId);
  if (activeTab) {
    activeTab.classList.add('active');
  }

  // Update window address text
  const addressBar = document.getElementById('window-address');
  if (addressBar) {
    const slug = tabId.replace('-tab', '');
    addressBar.textContent = `srilasya.design/${slug === 'home' ? 'home' : slug}`;
  }

  // Sync index
  currentTabIdx = tabNames.indexOf(tabId);
}

function navigateTab(direction) {
  currentTabIdx += direction;
  if (currentTabIdx < 0) {
    currentTabIdx = tabNames.length - 1;
  } else if (currentTabIdx >= tabNames.length) {
    currentTabIdx = 0;
  }
  switchWindowTab(tabNames[currentTabIdx]);
}

function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
  }
}

// Background Sparkle Generation
function createSparkles() {
  const container = document.getElementById('sparkles-container');
  if (!container) return;

  const symbols = ['✨', '✦', '🌸', '☁️', '🎈', '⭐️'];
  const colors = ['#e1ccff', '#ffd2e6', '#cbe3ff', '#ccf3db', '#ffe7cc'];
  
  setInterval(() => {
    const sparkle = document.createElement('div');
    sparkle.className = 'floating-sparkle';
    sparkle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    sparkle.style.left = `${Math.random() * 100}vw`;
    sparkle.style.color = colors[Math.floor(Math.random() * colors.length)];
    sparkle.style.animationDuration = `${3 + Math.random() * 4}s`;
    
    container.appendChild(sparkle);
    
    // Cleanup
    setTimeout(() => {
      sparkle.remove();
    }, 6000);
  }, 1200);
}

// Audio Player lo-fi controller
const bgMusic = document.getElementById('bg-music');
const playPauseBtn = document.getElementById('play-pause');
const playIcon = document.getElementById('play-icon');
const pauseIcon = document.getElementById('pause-icon');
const visualizer = document.getElementById('visualizer');
const trackTimer = document.getElementById('track-timer');
const trackStatus = document.querySelector('.track-status');

let audioTimerInterval = null;

function toggleMusic() {
  if (!bgMusic) return;

  if (bgMusic.paused) {
    bgMusic.play()
      .then(() => {
        playIcon.classList.add('hidden');
        pauseIcon.classList.remove('hidden');
        visualizer.classList.add('playing');
        trackStatus.textContent = 'Now Playing: Lo-fi Beats 🎧';
        startTimer();
      })
      .catch(err => {
        console.log("Audio play failed or blocked by browser autocomplete policies: ", err);
        // Play fallback visualizer animation anyway if user explicitly clicked
        playIcon.classList.add('hidden');
        pauseIcon.classList.remove('hidden');
        visualizer.classList.add('playing');
        trackStatus.textContent = 'Simulating Beats 🎧 (Audio blocked)';
        startTimer();
      });
  } else {
    pauseMusic();
  }
}

function pauseMusic() {
  if (!bgMusic) return;
  bgMusic.pause();
  playIcon.classList.remove('hidden');
  pauseIcon.classList.add('hidden');
  visualizer.classList.remove('playing');
  trackStatus.textContent = 'Lo-fi beats paused';
  clearInterval(audioTimerInterval);
}

function stopMusic() {
  if (!bgMusic) return;
  bgMusic.pause();
  bgMusic.currentTime = 0;
  playIcon.classList.remove('hidden');
  pauseIcon.classList.add('hidden');
  visualizer.classList.remove('playing');
  trackStatus.textContent = 'Lo-fi beats stopped';
  trackTimer.textContent = '00:00';
  clearInterval(audioTimerInterval);
}

function startTimer() {
  clearInterval(audioTimerInterval);
  audioTimerInterval = setInterval(() => {
    let current = 0;
    if (bgMusic && !bgMusic.paused) {
      current = bgMusic.currentTime;
    } else {
      // Simulate ticking if audio is blocked but playing visualizer
      const parts = trackTimer.textContent.split(':');
      current = parseInt(parts[0]) * 60 + parseInt(parts[1]) + 1;
    }

    const minutes = Math.floor(current / 60).toString().padStart(2, '0');
    const seconds = Math.floor(current % 60).toString().padStart(2, '0');
    trackTimer.textContent = `${minutes}:${seconds}`;
  }, 1000);
}

// Favorite Heart Burst Click Interaction
function triggerHeartBurst() {
  const btn = document.getElementById('favorite-btn');
  const footerBtn = document.getElementById('footer-fav-btn');
  
  // Add quick bounce animation to button
  btn.style.transform = 'scale(1.3)';
  footerBtn.style.transform = 'scale(1.3)';
  
  setTimeout(() => {
    btn.style.transform = '';
    footerBtn.style.transform = '';
  }, 2000);

  // Spurt some tiny hearts across the screen
  const container = document.body;
  for (let i = 0; i < 8; i++) {
    const heart = document.createElement('div');
    heart.className = 'floating-sparkle';
    heart.textContent = '💜';
    heart.style.left = `${40 + Math.random() * 20}vw`;
    heart.style.top = `${40 + Math.random() * 20}vh`;
    heart.style.animationDuration = '1.5s';
    heart.style.fontSize = `${14 + Math.random() * 12}px`;
    container.appendChild(heart);
    
    setTimeout(() => {
      heart.remove();
    }, 1500);
  }
}

// Web Audio API Retro Game Console Beeps
let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
}

function playTone(freq, duration, type = 'sine') {
  try {
    const ctx = getAudioContext();
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = type;
    osc.frequency.value = freq;
    
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (err) {
    console.log("Web Audio beep blocked or unsupported: ", err);
  }
}

function playGameSound(type) {
  if (type === 'a') {
    // High double jump sound
    playTone(523.25, 0.1, 'triangle'); // C5
    setTimeout(() => {
      playTone(659.25, 0.15, 'triangle'); // E5
    }, 100);
  } else if (type === 'b') {
    // Retro buzz sound
    playTone(329.63, 0.15, 'square'); // E4
    setTimeout(() => {
      playTone(261.63, 0.2, 'square'); // C4
    }, 80);
  }
}

// Contact Modal Controls
function openContactModal() {
  document.getElementById('contact-modal').classList.add('open');
}

function closeContactModal() {
  document.getElementById('contact-modal').classList.remove('open');
  document.getElementById('toast-message').classList.add('hidden');
}

function copyEmail() {
  const emailText = document.getElementById('email-text').textContent;
  navigator.clipboard.writeText(emailText)
    .then(() => {
      const toast = document.getElementById('toast-message');
      toast.classList.remove('hidden');
      
      // Retro play short success sound
      playTone(587.33, 0.08, 'sine'); // D5
      setTimeout(() => {
        playTone(880.00, 0.15, 'sine'); // A5
      }, 80);
      
      setTimeout(() => {
        toast.classList.add('hidden');
      }, 3000);
    })
    .catch(err => {
      console.log('Failed to copy: ', err);
    });
}

// Project Details Database Object
const projectsData = {
  xfleet: {
    title: "XFleet &mdash; Logistics & Delivery Platform",
    subtitle: "Wyreflow Technologies | UI/UX Intern",
    tagline: "Led end-to-end design iterations in Figma covering package tracking, driver routing, and delivery forms.",
    tags: ["ui/ux", "logistics", "figma mockups", "reusable design system"],
    details: [
      "Conducted user research with logistic coordinators to simplify complex tracking flows.",
      "Designed wireframes, high-fidelity mockups, and clickable interactive prototypes for driver package scans, QR generation, customer forms, and automated SMS alerts.",
      "Established a standard, reusable library of layout tokens, buttons, and form parameters in Figma to ensure consistent product updates.",
      "Identified and rectified complex information structures, improving usability metrics across navigation segments."
    ]
  },
  hireedge: {
    title: "HireEdge &mdash; Recruitment Platform UI/UX",
    subtitle: "Wyreflow Technologies | UI/UX Intern",
    tagline: "Designed complete dashboard views and workflows connecting job seekers, recruiters, and hiring managers.",
    tags: ["recruitment saas", "dashboard design", "collaborative specs"],
    details: [
      "Created wireframes and interactive prototypes for key user paths, simplifying applicant resumes scanning and recruiter search options.",
      "Constructed comprehensive dashboard views for recruitment metrics, candidate tracking cards, and job post builder screens.",
      "Participated directly in development feedback reviews, validating web components alignment with initial Figma designs."
    ]
  },
  hireshala: {
    title: "HireShala &mdash; Career & Internship Platform",
    subtitle: "Wyreflow Technologies | UI/UX Intern",
    tagline: "Built profile onboarding sequences and listings templates to make careers mapping more straightforward.",
    tags: ["career onboarding", "user flows", "interactive prototype"],
    details: [
      "Conducted surveys to determine friction areas in standard college internship application forms.",
      "Designed clean student onboarding guides, job maps list panels, and portfolio setup screen frames.",
      "Collaborated on building component specifications inside our team design system library."
    ]
  },
  "plant-disease": {
    title: "Plant Leaf Disease Detection (Patent Published)",
    subtitle: "Research Project & Patent (App. No. 202641012240)",
    tagline: "Engineered a plant leaf health classification pipeline using MobileNetV2 with a clean visual diagnostics dashboard.",
    tags: ["mobileNetV2", "machine learning", "patent", "flask interface"],
    details: [
      "Validated end-to-end classification algorithms, performing preprocessing and pipeline validation checks.",
      "Created a user interface dashboard where agricultural extension workers upload leaves and view highlighted disease regions.",
      "Co-authored patent 'MobileNetV2-Based Plant Leaf Disease Detection & Classification', published in February 2026."
    ]
  },
  ecommerce: {
    title: "E-Commerce Store (MERN Stack)",
    subtitle: "Full Stack Web Application",
    tagline: "Coded a complete online store with shopping carts, checkouts, and administrator product controls.",
    tags: ["mongodb", "express", "react.js", "node.js"],
    details: [
      "Built semantic user interfaces in React.js for product search grids, filtering categories, and checkout validation inputs.",
      "Wrote backend API services in Node.js and Express to manage cart arrays, order logs, and database status codes.",
      "Set up role-based security blocks to isolate customer actions from backend administrator dashboards."
    ]
  },
  "testing-framework": {
    title: "Automated Browser Testing Framework",
    subtitle: "Python & Selenium QA Automation",
    tagline: "Coded a test validation framework verifying form feedback and user authorization flows.",
    tags: ["python", "selenium", "automated test scripts", "qa regression"],
    details: [
      "Coded clean, repeatable test routines covering profile access security, registration fields, and cross-browser consistency.",
      "Integrated validation assertions, reducing manual testing time by verifying login parameters in parallel.",
      "Automated reports formatting to logs output, providing clear replication paths for debugging."
    ]
  }
};

// Project Modal Open/Close Controls
function openProjectModal(projectId) {
  const pData = projectsData[projectId];
  if (!pData) return;
  
  // Set content
  document.getElementById('modal-project-title').innerHTML = pData.title;
  
  let tagsHTML = pData.tags.map(t => `<span class="p-tag p-tag-purple" style="margin-right: 5px; margin-bottom: 5px; display:inline-block">${t}</span>`).join('');
  
  let detailsListHTML = pData.details.map(d => `<li>${d}</li>`).join('');
  
  const bodyContent = `
    <h4 style="font-family: 'Fredoka', sans-serif; font-size: 1.1rem; color: var(--border-dark); margin-bottom: 8px;">${pData.subtitle}</h4>
    <p class="modal-para"><em>${pData.tagline}</em></p>
    <div style="margin-bottom: 20px;">${tagsHTML}</div>
    <h5 class="modal-list-title">Key Contributions:</h5>
    <ul class="modal-list">${detailsListHTML}</ul>
  `;
  
  document.getElementById('modal-project-body').innerHTML = bodyContent;
  document.getElementById('project-modal').classList.add('open');
  
  // Play retro open click beep
  playTone(440.00, 0.08, 'sine'); // A4
  setTimeout(() => {
    playTone(554.37, 0.1, 'sine'); // C#5
  }, 80);
}

function closeProjectModal() {
  document.getElementById('project-modal').classList.remove('open');
  // Play retro close beep
  playTone(349.23, 0.1, 'sine'); // F4
}

// Global Modal Esc Close and click outside close listener
window.addEventListener('click', (e) => {
  const projModal = document.getElementById('project-modal');
  const contactModal = document.getElementById('contact-modal');
  if (e.target === projModal) {
    closeProjectModal();
  }
  if (e.target === contactModal) {
    closeContactModal();
  }
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeProjectModal();
    closeContactModal();
  }
});

// App Initialization
window.addEventListener('DOMContentLoaded', () => {
  createSparkles();
});
