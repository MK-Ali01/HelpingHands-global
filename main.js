/* ========================
   main.js - HelpingHands Global
   All page functions (except Home)
===========================*/

/* ========================
   PROJECTS PAGE FUNCTIONS
=========================== */
const isRegisteredUser = true;

function addProject() {
    if (!isRegisteredUser) return;

    const title = document.getElementById("projectTitle")?.value.trim();
    const desc = document.getElementById("projectDesc")?.value.trim();
    const msg = document.getElementById("formMessage");
    const projectList = document.getElementById("projectList");

    if (!title || !desc) {
        msg.style.color = "red";
        msg.innerText = "Please fill all fields.";
        return;
    }

    const projectCard = document.createElement("div");
    projectCard.className = "card";
    projectCard.innerHTML = `<h3>${title}</h3><p>${desc}</p>`;
    projectList?.appendChild(projectCard);

    document.getElementById("projectTitle").value = "";
    document.getElementById("projectDesc").value = "";

    msg.style.color = "green";
    msg.innerText = "Project added successfully!";
}

/* ========================
   DONATION PAGE FUNCTIONS
=========================== */
function toggleAnonymous() {
    const isAnonymous = document.getElementById("anonymous")?.checked;
    ["name","contact","email"].forEach(id => {
        const el = document.getElementById(id);
        if(el) el.disabled = isAnonymous;
    });
}

function submitDonation() {
    const amount = document.getElementById("amount")?.value;
    const card = document.getElementById("card")?.value;
    const project = document.getElementById("project")?.value;
    const msg = document.getElementById("donationMsg");

    if (!amount || !card || !project) {
        msg.style.color = "red";
        msg.innerText = "Please fill all required fields.";
        return;
    }

    msg.style.color = "green";
    msg.innerText = "Thank you for your donation!";
    document.getElementById("donationForm")?.reset();
}

/* ========================
   EVENTS PAGE FUNCTIONS
=========================== */
function registerEvent() {
    const fields = ["eventName","organizer","eventDate","location","description","userName","userContact","userEmail"];
    const data = {};
    let valid = true;

    fields.forEach(id => {
        const el = document.getElementById(id);
        if (!el || !el.value.trim()) valid = false;
        else data[id] = el.value.trim();
    });

    const msg = document.getElementById("eventMsg");
    if (!valid) {
        msg.style.color = "red";
        msg.innerText = "Please fill all the fields.";
        return;
    }

    const eventList = document.getElementById("eventList");
    const eventCard = document.createElement("div");
    eventCard.className = "event-card";
    eventCard.innerHTML = `
        <h3>${data.eventName}</h3>
        <p><strong>Organizer:</strong> ${data.organizer}</p>
        <p><strong>Date:</strong> ${data.eventDate}</p>
        <p><strong>Location:</strong> ${data.location}</p>
        <p><strong>Details:</strong> ${data.description}</p>
        <p><strong>Registered By:</strong> ${data.userName}</p>
        <p><strong>Contact:</strong> ${data.userContact}</p>
        <p><strong>Email:</strong> ${data.userEmail}</p>
        <small>Registration successful!</small>
    `;
    eventList?.appendChild(eventCard);

    document.getElementById("eventForm")?.reset();
    msg.style.color = "green";
    msg.innerText = "Event registration successful!";
}

/* ========================
   CONTACT PAGE FUNCTION
=========================== */
function submitContact() {
    const name = document.getElementById("contactName")?.value.trim();
    const email = document.getElementById("contactEmail")?.value.trim();
    const subject = document.getElementById("contactSubject")?.value.trim();
    const message = document.getElementById("contactMessage")?.value.trim();
    const msgEl = document.getElementById("contactMsg");

    if (!name || !email || !subject || !message) {
        msgEl.style.color = "red";
        msgEl.innerText = "Please fill all fields.";
        return;
    }

    msgEl.style.color = "green";
    msgEl.innerText = "Message sent successfully!";
    document.getElementById("contactForm")?.reset();
}

/* ========================
   ADMIN LOGIN & DASHBOARD
=========================== */
function adminLogin() {
    const user = document.getElementById("adminUser")?.value.trim();
    const pass = document.getElementById("adminPass")?.value.trim();
    const msg = document.getElementById("adminMsg");

    if (user === "admin" && pass === "admin123") {
        msg.style.color = "green";
        msg.innerText = "Login successful!";
        document.getElementById("adminDashboard").style.display = "block";
        displayAdminData();
    } else {
        msg.style.color = "red";
        msg.innerText = "Invalid credentials!";
    }
}

function displayAdminData() {
    const allData = document.getElementById("allData");
    allData.innerHTML = `
        <p>Projects, Donations, Events, Publications, Contacts can be viewed and approved here.</p>
        <ul>
            <li>Project submissions</li>
            <li>Donation logs</li>
            <li>Event registrations</li>
            <li>Publication uploads</li>
            <li>Contact messages</li>
        </ul>
    `;
}
/* ================= SAMPLE DATA (Simulating User Entries) ================= */

let projects = [
    { name: "Clean Water Drive", desc: "Providing clean water", user: "Ali", status: "Pending" }
];

let publications = [
    { title: "Health Awareness", category: "Medical", user: "Sara", status: "Pending" }
];

let events = [
    { name: "Blood Donation Camp", date: "2025-01-10", location: "Lahore", status: "Pending" }
];

/* ================= RENDER FUNCTIONS ================= */

function renderProjects() {
    let table = document.getElementById("projectsTable");
    table.innerHTML = "";
    projects.forEach((p, i) => {
        table.innerHTML += `
        <tr>
            <td>${p.name}</td>
            <td>${p.desc}</td>
            <td>${p.user}</td>
            <td class="status-${p.status.toLowerCase()}">${p.status}</td>
            <td>
                <button class="approve-btn" onclick="updateProject(${i}, 'Approved')">Approve</button>
                <button class="disapprove-btn" onclick="updateProject(${i}, 'Disapproved')">Disapprove</button>
            </td>
        </tr>`;
    });
}

function renderPublications() {
    let table = document.getElementById("publicationsTable");
    table.innerHTML = "";
    publications.forEach((p, i) => {
        table.innerHTML += `
        <tr>
            <td>${p.title}</td>
            <td>${p.category}</td>
            <td>${p.user}</td>
            <td class="status-${p.status.toLowerCase()}">${p.status}</td>
            <td>
                <button class="approve-btn" onclick="updatePublication(${i}, 'Approved')">Approve</button>
                <button class="disapprove-btn" onclick="updatePublication(${i}, 'Disapproved')">Disapprove</button>
            </td>
        </tr>`;
    });
}

function renderEvents() {
    let table = document.getElementById("eventsTable");
    table.innerHTML = "";
    events.forEach((e, i) => {
        table.innerHTML += `
        <tr>
            <td>${e.name}</td>
            <td>${e.date}</td>
            <td>${e.location}</td>
            <td class="status-${e.status.toLowerCase()}">${e.status}</td>
            <td>
                <button class="approve-btn" onclick="updateEvent(${i}, 'Approved')">Approve</button>
                <button class="disapprove-btn" onclick="updateEvent(${i}, 'Disapproved')">Disapprove</button>
            </td>
        </tr>`;
    });
}

/* ================= UPDATE STATUS FUNCTIONS ================= */

function updateProject(index, status) {
    projects[index].status = status;
    renderProjects();
}

function updatePublication(index, status) {
    publications[index].status = status;
    renderPublications();
}

function updateEvent(index, status) {
    events[index].status = status;
    renderEvents();
}

/* ================= INITIAL LOAD ================= */

document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("projectsTable")) renderProjects();
    if (document.getElementById("publicationsTable")) renderPublications();
    if (document.getElementById("eventsTable")) renderEvents();
});
