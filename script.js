let isAdmin = false;
const notices = [];
const votes = [];

const noticeList = document.getElementById("noticeList");
const settingsBtn = document.getElementById("settingsBtn");
const addBtn = document.getElementById("addBtn");
const viewMode = document.getElementById("viewMode");

// MODALS
const settingsModal = document.getElementById("settingsModal");
const loginModal = document.getElementById("loginModal");
const addTypeModal = document.getElementById("addTypeModal");
const formModal = document.getElementById("formModal");
const formContainer = document.getElementById("formContainer");

// SETTINGS BUTTON
settingsBtn.addEventListener("click", () => (settingsModal.style.display = "flex"));
document.getElementById("closeSettings").addEventListener("click", () => (settingsModal.style.display = "none"));

// Outside click → close modal
window.addEventListener("click", (e) => {
  if (e.target === settingsModal) settingsModal.style.display = "none";
  if (e.target === loginModal) loginModal.style.display = "none";
  if (e.target === addTypeModal) addTypeModal.style.display = "none";
  if (e.target === formModal) formModal.style.display = "none";
});

// THEME SWITCH
document.getElementById("darkModeBtn").addEventListener("click", () => {
  document.body.classList.remove("light");
  document.body.classList.add("dark");
});
document.getElementById("lightModeBtn").addEventListener("click", () => {
  document.body.classList.remove("dark");
  document.body.classList.add("light");
});

// 🌐 LANGUAGE TOGGLE
let currentLang = localStorage.getItem("lang") || "bn";
const langText = {
  bn: {
    settings: "সেটিংস",
    dark: "🌙 ডার্ক মোড",
    light: "☀️ লাইট মোড",
    adminLogin: "🔐 অ্যাডমিন লগইন",
    close: "বন্ধ করুন",
    addNotice: "📢 নোটিশ",
    addVote: "🗳️ ভোট",
    view: "ভিউ:",
    semester: "সেমিস্টার:",
    shift: "শিফট:",
  },
  en: {
    settings: "Settings",
    dark: "🌙 Dark Mode",
    light: "☀️ Light Mode",
    adminLogin: "🔐 Admin Login",
    close: "Close",
    addNotice: "📢 Notice",
    addVote: "🗳️ Vote",
    view: "View:",
    semester: "Semester:",
    shift: "Shift:",
  },
};

// Add language toggle button dynamically
const settingsContent = document.querySelector("#settingsModal .modal-content");
const langBtn = document.createElement("button");
langBtn.id = "langToggleBtn";
langBtn.textContent = currentLang === "bn" ? "🌐 English" : "🌐 বাংলা";
settingsContent.insertBefore(langBtn, document.getElementById("closeSettings"));

// Toggle language on click
langBtn.addEventListener("click", () => {
  currentLang = currentLang === "bn" ? "en" : "bn";
  localStorage.setItem("lang", currentLang);
  updateLanguage();
  langBtn.textContent = currentLang === "bn" ? "🌐 English" : "🌐 বাংলা";
});

function updateLanguage() {
  const t = langText[currentLang];
  document.querySelector("#settingsModal h3").textContent = t.settings;
  document.querySelector("#darkModeBtn").textContent = t.dark;
  document.querySelector("#lightModeBtn").textContent = t.light;
  document.querySelector("#adminLoginBtn").textContent = t.adminLogin;
  document.querySelector("#closeSettings").textContent = t.close;
  document.querySelector("#addTypeModal h3").textContent = t.settings;
  document.querySelector("#addNoticeBtn").textContent = t.addNotice;
  document.querySelector("#addVoteBtn").textContent = t.addVote;

  document.querySelector('label[for="viewMode"]').textContent = t.view;
  document.querySelector('label[for="semester"]').textContent = t.semester;
  document.querySelector('label[for="shift"]').textContent = t.shift;
}
updateLanguage(); // initial load

// LOGIN SYSTEM
document.getElementById("adminLoginBtn").addEventListener("click", () => {
  loginModal.style.display = "flex";
  settingsModal.style.display = "none";
});
document.getElementById("loginSubmit").addEventListener("click", () => {
  const u = document.getElementById("username").value;
  const p = document.getElementById("password").value;
  if (u === "admin" && p === "1234") {
    isAdmin = true;
    viewMode.value = "admin";
    loginModal.style.display = "none";
    alert("Admin logged in ✅");
    addBtn.style.display = "inline";
  } else {
    document.getElementById("loginMsg").textContent =
      currentLang === "bn" ? "❌ ভুল Username বা Password" : "❌ Wrong Username or Password";
  }
});

// VIEW MODE CHANGE
viewMode.addEventListener("change", () => {
  const mode = viewMode.value;
  if (mode === "admin") {
    if (!isAdmin) {
      alert(currentLang === "bn" ? "🔐 দয়া করে আগে Admin Login করুন!" : "🔐 Please login as Admin first!");
      viewMode.value = "student";
      return;
    }
    addBtn.style.display = "inline";
  } else {
    addBtn.style.display = "none";
  }
});

// ADD BTN -> Choose Type
addBtn.addEventListener("click", () => {
  if (!isAdmin) return alert(currentLang === "bn" ? "শুধু Admin Add করতে পারবে!" : "Only Admin can add!");
  addTypeModal.style.display = "flex";
});

// ADD NOTICE
document.getElementById("addNoticeBtn").addEventListener("click", () => {
  addTypeModal.style.display = "none";
  formModal.style.display = "flex";
  formContainer.innerHTML = `
    <h3>${currentLang === "bn" ? "নতুন নোটিশ" : "New Notice"}</h3>
    <input type="text" id="nTitle" placeholder="${currentLang === "bn" ? "বিষয় / শিরোনাম" : "Subject / Headline"}">
    <textarea id="nText" placeholder="${currentLang === "bn" ? "বিস্তারিত" : "Description"}"></textarea>
    <button id="submitNotice">${currentLang === "bn" ? "দাখিল করুন" : "Submit"}</button>
  `;
  document.getElementById("submitNotice").addEventListener("click", () => {
    const title = document.getElementById("nTitle").value;
    const text = document.getElementById("nText").value;
    if (title && text) {
      const time = new Date().toLocaleString();
      notices.push({ id: Date.now(), title, text, time });
      renderAll();
      formModal.style.display = "none";
    }
  });
});

// ADD VOTE
document.getElementById("addVoteBtn").addEventListener("click", () => {
  addTypeModal.style.display = "none";
  formModal.style.display = "flex";
  let optionCount = 2;
  formContainer.innerHTML = `
    <h3>${currentLang === "bn" ? "নতুন ভোট" : "New Vote"}</h3>
    <input type="text" id="vTitle" placeholder="${currentLang === "bn" ? "ভোট শিরোনাম" : "Vote Title"}">
    <textarea id="vDesc" placeholder="${currentLang === "bn" ? "ভোট বর্ণনা" : "Vote Description"}"></textarea>
    <div id="voteOptions">
      <input type="text" class="vOpt" placeholder="Option 1">
      <input type="text" class="vOpt" placeholder="Option 2">
    </div>
    <img src="add2.png" id="addOption" style="width:25px;cursor:pointer;margin:10px auto;display:block;">
    <button id="submitVote">${currentLang === "bn" ? "দাখিল করুন" : "Submit"}</button>
  `;

  document.getElementById("addOption").addEventListener("click", () => {
    if (optionCount < 10) {
      optionCount++;
      const opt = document.createElement("input");
      opt.className = "vOpt";
      opt.placeholder = `Option ${optionCount}`;
      document.getElementById("voteOptions").appendChild(opt);
    } else alert(currentLang === "bn" ? "সর্বোচ্চ 10টি অপশন যোগ করা যাবে!" : "Maximum 10 options allowed!");
  });

  document.getElementById("submitVote").addEventListener("click", () => {
    const title = document.getElementById("vTitle").value;
    const desc = document.getElementById("vDesc").value;
    const opts = Array.from(document.querySelectorAll(".vOpt"))
      .map(o => o.value)
      .filter(o => o.trim());
    if (title && desc && opts.length >= 2) {
      const time = new Date().toLocaleString();
      const optArr = opts.map(o => ({ name: o, votes: 0 }));
      votes.push({ id: Date.now(), title, desc, time, options: optArr, voted: false });
      renderAll();
      formModal.style.display = "none";
    }
  });
});

// RENDER FUNCTION
function renderAll() {
  noticeList.innerHTML = "";

  notices.forEach(n => {
    const div = document.createElement("div");
    div.className = "notice";
    div.innerHTML = `
      <h3>${n.title}</h3>
      <p>${n.text}</p>
      <span class="read-more">${currentLang === "bn" ? "আরও পড়ুন" : "Read More"}</span>
      <small>🕒 ${n.time}</small>
    `;
    noticeList.appendChild(div);
  });

  votes.forEach(v => {
    const div = document.createElement("div");
    div.className = "vote";
    div.innerHTML = `
      <h3>${v.title}</h3>
      <p>${v.desc}</p>
      <small>🕒 ${v.time}</small>
      <div class="vote-options">
        ${v.options
          .map(
            (o, i) =>
              `<div class="vote-option" data-id="${v.id}" data-index="${i}">
                <span>${o.name}</span> 
                <span class="count">${o.votes}</span>
                <span class="check">✔️</span>
              </div>`
          )
          .join("")}
      </div>
    `;
    noticeList.appendChild(div);
  });

  document.querySelectorAll(".read-more").forEach(btn => {
    btn.addEventListener("click", () => {
      const parent = btn.parentElement;
      parent.classList.toggle("expanded");
      btn.textContent = parent.classList.contains("expanded")
        ? currentLang === "bn" ? "কম দেখুন" : "Read Less"
        : currentLang === "bn" ? "আরও পড়ুন" : "Read More";
    });
  });

  document.querySelectorAll(".vote-option").forEach(opt => {
    opt.addEventListener("click", () => {
      const voteId = opt.dataset.id;
      const idx = opt.dataset.index;
      const vote = votes.find(v => v.id == voteId);

      if (!vote.voted) {
        vote.voted = true;
        vote.options[idx].votes++;
        renderAll();
      } else {
        alert(currentLang === "bn" ? "আপনি ইতিমধ্যেই ভোট দিয়েছেন!" : "You already voted!");
      }
    });
  });
}

// hide add button by default
addBtn.style.display = "none";
