import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  FacebookAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.14.0/firebase-auth.js";
import {
  getFirestore,
  collection,
  addDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.14.0/firebase-firestore.js";

import { firebaseConfig } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const googleProvider = new GoogleAuthProvider();
const facebookProvider = new FacebookAuthProvider();

const $ = (id) => document.getElementById(id);

const googleBtn = $("google-btn");
const facebookBtn = $("facebook-btn");
const logoutBtn = $("logout-btn");
const authError = $("auth-error");

const publicSection = $("public-section");
const privateSection = $("private-section");
const userBox = $("user-box");

const projectForm = $("project-form");
const projectsEl = $("projects");
const emptyMsg = $("empty-msg");
const countEl = $("project-count");

let unsubscribeProjects = null;

function showError(message) {
  authError.textContent = message;
  authError.hidden = !message;
}

function authErrorMessage(err) {
  switch (err.code) {
    case "auth/popup-closed-by-user":
    case "auth/cancelled-popup-request":
      return "Prijava je otkazana.";
    case "auth/popup-blocked":
      return "Preglednik je blokirao skočni prozor. Dozvoli popup i pokušaj ponovo.";
    case "auth/unauthorized-domain":
      return "Domena nije dozvoljena. Dodaj je u Firebase → Authentication → Settings → Authorized domains.";
    case "auth/account-exists-with-different-credential":
      return "Račun s ovim emailom već postoji kod drugog providera. Prijavi se putem Googlea.";
    case "auth/operation-not-allowed":
      return "Ovaj način prijave nije omogućen u Firebase konzoli.";
    default:
      return "Greška pri prijavi: " + err.message;
  }
}

async function login(provider, button) {
  showError("");
  button.disabled = true;
  try {
    await signInWithPopup(auth, provider);
  } catch (err) {
    console.error(err);
    showError(authErrorMessage(err));
  } finally {
    button.disabled = false;
  }
}

googleBtn.addEventListener("click", () => login(googleProvider, googleBtn));
facebookBtn.addEventListener("click", () => login(facebookProvider, facebookBtn));
logoutBtn.addEventListener("click", () => signOut(auth));

onAuthStateChanged(auth, (user) => {
  if (user) {
    showUser(user);
    listenToProjects(user.uid);
  } else {
    hideUser();
  }
});

function showUser(user) {
  $("user-name").textContent = user.displayName || "Korisnik";
  $("user-email").textContent = user.email || "";
  $("welcome-name").textContent = (user.displayName || "korisniče").split(" ")[0];

  const avatar = $("user-avatar");
  avatar.src = user.photoURL ||
    "https://ui-avatars.com/api/?background=38bdf8&color=0b1220&name=" +
    encodeURIComponent(user.displayName || "K");

  userBox.hidden = false;
  privateSection.hidden = false;
  publicSection.hidden = true;
}

function hideUser() {
  if (unsubscribeProjects) {
    unsubscribeProjects();
    unsubscribeProjects = null;
  }
  projectsEl.replaceChildren();
  userBox.hidden = true;
  privateSection.hidden = true;
  publicSection.hidden = false;
}

function projectsCollection(uid) {
  return collection(db, "users", uid, "projects");
}

function listenToProjects(uid) {
  if (unsubscribeProjects) unsubscribeProjects();

  const q = query(projectsCollection(uid), orderBy("createdAt", "desc"));
  unsubscribeProjects = onSnapshot(
    q,
    (snapshot) => {
      projectsEl.replaceChildren();
      snapshot.forEach((d) => projectsEl.appendChild(createProjectCard(uid, d.id, d.data())));

      const n = snapshot.size;
      countEl.textContent = n ? `(${n})` : "";
      emptyMsg.hidden = n > 0;
    },
    (err) => {
      console.error(err);
      emptyMsg.hidden = false;
      emptyMsg.textContent = "Greška pri učitavanju projekata: " + err.message;
    }
  );
}

function createProjectCard(uid, id, data) {
  const card = document.createElement("article");
  card.className = "project";

  const title = document.createElement("h3");
  title.textContent = data.title;

  const desc = document.createElement("p");
  desc.textContent = data.description;

  card.append(title, desc);

  if (data.tech && data.tech.length) {
    const tags = document.createElement("div");
    tags.className = "tags";
    data.tech.forEach((t) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = t;
      tags.appendChild(span);
    });
    card.appendChild(tags);
  }

  const actions = document.createElement("div");
  actions.className = "project-actions";

  if (data.link && /^https?:\/\//i.test(data.link)) {
    const a = document.createElement("a");
    a.href = data.link;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = "Otvori →";
    actions.appendChild(a);
  } else {
    actions.appendChild(document.createElement("span"));
  }

  const del = document.createElement("button");
  del.className = "btn btn-danger";
  del.textContent = "Obriši";
  del.addEventListener("click", async () => {
    if (!confirm(`Obrisati projekat "${data.title}"?`)) return;
    try {
      await deleteDoc(doc(db, "users", uid, "projects", id));
    } catch (err) {
      alert("Brisanje nije uspjelo: " + err.message);
    }
  });
  actions.appendChild(del);

  card.appendChild(actions);
  return card;
}

projectForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const user = auth.currentUser;
  if (!user) return;

  const title = $("p-title").value.trim();
  const description = $("p-desc").value.trim();
  const tech = $("p-tech").value
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean)
    .slice(0, 8);
  const link = $("p-link").value.trim();

  if (!title || !description) return;

  const submitBtn = projectForm.querySelector("button[type=submit]");
  submitBtn.disabled = true;
  try {
    await addDoc(projectsCollection(user.uid), {
      title,
      description,
      tech,
      link,
      createdAt: serverTimestamp()
    });
    projectForm.reset();
  } catch (err) {
    console.error(err);
    alert("Dodavanje nije uspjelo: " + err.message);
  } finally {
    submitBtn.disabled = false;
  }
});
