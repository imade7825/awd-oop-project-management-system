//Basisklasse: Person
export class Person {
  //Konstruktor mit vor und nachnamen
  constructor(firstName, lastName) {
    this.firstName = firstName;
    this.lastName = lastName;
  }
  //Methode: vollständigen namen zurückgeben
  getFullName() {
    return `${this.firstName} ${this.lastName}`;
  }

  //Getter: initialen im Format "A.B."
  get initials() {
    const f = this.firstName?.[0] ?? "";
    const l = this.lastName?.[0] ?? "";
    return `${f}.${l}.`.toUpperCase();
  }
}

//Abegleitet: Employee
export class Employee extends Person {
  //Private felder(nur innerhalb der klasse sichtbar)
  #salary;
  #employeeId;

  //Konstruktor nimmt Namen und EmployeeId
  constructor(firstName, lastName, employeeId) {
    super(firstName, lastName); //Person konstruktor aufrufen
    this.#employeeId = String(employeeId); //Id als string sichern
    this.#salary = 50000; //Startgehalt
  }

  //Geter: Id zurückgeben (lesbar, aber nicht schreibbar)
  get id() {
    return this.#employeeId; //Private Id sicher ausgeben
  }

  //Seter: Geahlt- darf nicht gesenkt werden
  set salary(newSalary) {
    const salaryAsNumber = Number(newSalary);
    if (!Number.isFinite(salaryAsNumber) || salaryAsNumber <= 0) {
      console.error("Ungültiges Gehalt!");
      return;
    } else if (salaryAsNumber < this.#salary) {
      console.error("Salary cannot be decreased!");
      return;
    }
    this.#salary = salaryAsNumber;
  }
  //Getter: Jahresgehalt zurückgeben
  get annualPay() {
    return this.#salary; //Sicherer zugriff auf privates Gehalt
  }
}

//Abgeleitet: manager
export class Manager extends Employee {
  //Private liste der Projekte
  #projectsManaged = []; //Leeres Array zu beginn

  //Konstruktor wie Employee(vererbt)
  constructor(firstName, lastName, employeeId) {
    super(firstName, lastName, employeeId); //Employee konstruktor
  }
  //Methode: Projekt zuweisen
  assignProject(projectName) {
    const name = String(projectName).trim();
    if (!name) return;
    this.#projectsManaged.push(name); // Projekt eintragen
  }

  //Getter: Anzahl verwalteter projekte
  get projectCount() {
    return this.#projectsManaged.length;
  }
}

//Utility: Projekt task (keine vererbung von Person)
export class ProjectTask {
  //Privater status mit erlaubten werten
  #status = "Pending"; //Startstatus "pending"

  //Beschreibung und zugewiesene Employee
  constructor(description, assignedTo) {
    this.description = String(description);
    if (!(assignedTo instanceof Employee)) {
      throw new Error("assigned To muss eine Employee sein!");
    }
    this.assignedTo = assignedTo; //Employee instanz sichern
  }

  //Getter: Ist die Aufgabe erledigt?
  get isDone() {
    return this.#status == "Completed"; //True wenn abgeschlossen
  }

  //Optionale Lesbarkeit des Status (nur lesen)
  get status() {
    return this.#status; //Für UI Anzeige
  }

  //Status auf "InProgress" setzen
  markInProgress() {
    if (this.#status === "Completed") return; //Fertige tasks nicht ändern
    this.#status = "InProgress"; //In Arbeit setzen
  }

  //Status auf "Completed" setzen
  completeTask() {
    this.#status = "Completed"; //Abgeschlossen markieren
  }
}
