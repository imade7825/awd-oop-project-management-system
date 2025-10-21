//Demo-Logik und UI-Verknüpfung
import { Employee, Manager, ProjectTask } from "./classes.js";

//Instanzen erstellen
const projectManager = new Manager("Smith", "Schwarzkopf", "M500");
const developer = new Employee("Imade", "Elbahit", "E010");

//Salary-Setter testen (Validierung)
projectManager.salary = 750000;

//Task anlegen und in Arbeit setzen
const task1 = new ProjectTask("Implement login feature,", developer);
task1.markInProgress();

//Getter/Vererbung testen
console.log(`Manager Initials: ${projectManager.initials}`); // L.S.
console.log(`Task Status: ${task1.isDone}`); // false
console.log(`Annual Pay: ${projectManager.annualPay}`); // 75000

//Demo UI
//DOM-Element selektieren
const $ = (sel) => document.querySelector(sel);
const managerNameEl = $("#manager-name"); // Manager-Name
const managerInfoEl = $("#manager-info"); // Manager-Info
const raiseInputEl = $("#raise-input"); // Eingabefeld Gehalt
const raiseBtnEl = $("#raise-btn"); // Button Gehalt erhöhen
const projectInputEl = $("#project-input"); // Eingabefeld Projekt
const projectBtnEl = $("#project-btn"); // Button Projekt zuweisen
const projectCountEl = $("#project-count"); // Anzeige Anzahl Projekte
const tasksListEl = $("#tasks-list"); // Liste Aufgaben
const newTaskDescEl = $("#newtask-desc"); // Eingabe neue Aufgabe
const newTaskEmpEl = $("#newtask-emp"); // Auswahl Mitarbeiter
const newTaskCreateEl = $("#newtask-create"); // Button neue Aufgabe
const consoleHintEl = $("#console-hint"); //Hinweis Konsole

// Interne Task-Liste für UI
const tasks = [task1]; // Start mit task1

// Mitarbeiter-Auswahl für neue Tasks füllen
const employees = [projectManager, developer]; // Liste verfügbarer Employees
employees.forEach((emp) => {
  const opt = document.createElement("option"); // Option erzeugen
  opt.value = emp.id; // Wert = Employee-ID
  opt.textContent = `${emp.getFullName()} (${emp.id})`; // Sichtbarer Text
  newTaskEmpEl.appendChild(opt); // In Auswahl einfügen
});

// Manager-Header rendern
function renderManager() {
  managerNameEl.textContent = `${projectManager.getFullName()} (${
    projectManager.initials
  })`; // Name + Initialen
  managerInfoEl.textContent = `ID: ${projectManager.id} | Jahresgehalt: ${projectManager.annualPay} €`; // Infozeile
  projectCountEl.textContent = String(projectManager.projectCount); // Anzahl Projekte
}

// Task-Liste rendern
function renderTasks() {
  tasksListEl.innerHTML = ""; // Liste leeren
  tasks.forEach((t, idx) => {
    // Über alle Tasks
    const li = document.createElement("li"); // <li> erzeugen
    li.className = "task"; // Klasse für Styling
    li.innerHTML = `
      <div><strong>${idx + 1}.</strong> ${t.description}</div>
      <div>Für: ${t.assignedTo.getFullName()} (${t.assignedTo.id})</div>
      <div>Status: <span class="status">${t.status}</span></div>
      <div class="actions">
        <button data-act="start" data-idx="${idx}">In Progress</button>
        <button data-act="done" data-idx="${idx}">Abschließen</button>
      </div>
    `; // Inhalt setzen
    tasksListEl.appendChild(li); // In Liste einfügen
  });
}

// Klick-Handler für Task-Buttons
tasksListEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button"); // Button ermitteln
  if (!btn) return; // Nichts tun, wenn kein Button
  const idx = Number(btn.dataset.idx); // Index aus data-Attribut
  const act = btn.dataset.act; // Aktion aus data-Attribut
  const task = tasks[idx]; // Task-Objekt
  if (!task) return; // Safety-Check

  if (act === "start") task.markInProgress(); // Status auf InProgress
  if (act === "done") task.completeTask(); // Status auf Completed

  renderTasks(); // Liste neu zeichnen
});

// Button: Gehalt erhöhen
raiseBtnEl.addEventListener("click", () => {
  const value = Number(raiseInputEl.value); // Eingabewert lesen
  projectManager.salary = value; // Setter anwenden (Regel greift)
  renderManager(); // Anzeige aktualisieren
  consoleHintEl.textContent =
    "Tipp: Öffne die Konsole für Log-Meldungen (F12)."; // Hinweis
});

// Button: Projekt zuweisen
projectBtnEl.addEventListener("click", () => {
  const name = projectInputEl.value.trim(); // Projektname
  if (!name) return; // Leere Eingaben ignorieren
  projectManager.assignProject(name); // Projekt hinzufügen
  projectInputEl.value = ""; // Feld leeren
  renderManager(); // Anzeige aktualisieren
});

// Button: Neue Aufgabe anlegen
newTaskCreateEl.addEventListener("click", () => {
  const desc = newTaskDescEl.value.trim(); // Beschreibung lesen
  const empId = newTaskEmpEl.value; // Gewählte Employee-ID
  if (!desc) return; // Leere Beschreibung ignorieren
  const assignee = employees.find((e) => e.id === empId); // Employee zuordnen
  if (!assignee) return; // Safety-Check
  const t = new ProjectTask(desc, assignee); // Task erzeugen
  tasks.push(t); // Zur Liste hinzufügen
  newTaskDescEl.value = ""; // Feld leeren
  renderTasks(); // Liste aktualisieren
});

// Erste Initialisierung
renderManager(); // Manager-Daten anzeigen
renderTasks(); // Task-Liste anzeigen
