
```markdown
# Service Help Desk — IT Service Request Management System

A full-stack IT service request and ticket tracking application built with **ASP.NET Core Web API**, **C#**, **Entity Framework Core**, **SQLite**, and **React (Vite)**. Designed for internal IT support teams and small-to-medium businesses (SMBs) to streamline ticket submission, lifecycle tracking, search, and administrative resolution.

---

## 📋 Overview & Business Value

Internal IT teams often lose visibility when service requests are scattered across emails or spreadsheets. This capstone solution centralizes the entire ticket lifecycle into a decoupled three-tier architecture (`Capstone.React` → `Capstone.API` → `Capstone.DAL`), enabling teams to:

- **Submit & Track Tickets Effortlessly:** Employees can raise IT service requests, monitor real-time status updates, search existing tickets, and reopen resolved issues when needed.
- **Empower IT Administrators:** Role-based workflows (`User` and `Role` models) give admins a dedicated dashboard (`AdminViewServiceRequests`) to review, manage, and close incoming requests.
- **Deploy Lightweight Persistence:** Backed by **Entity Framework Core** and **SQLite** (`ServiceDeskDB.db`) for zero-configuration local setup and reliable relational storage.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React, Vite, JavaScript (JSX), Modular CSS3 |
| **Backend API** | ASP.NET Core Web API (`Capstone.API`), C# |
| **Data Access & ORM** | Entity Framework Core (`HelpDeskDbContext`), Repository Pattern (`IRepository` / `Repository`) |
| **Database** | SQLite (`ServiceDeskDB.db`) with EF Core Code-First Migrations |
| **CI/CD Documentation** | Azure DevOps Pipeline configuration (`azure-pipelines.yml`) & Case Study documentation |

---

## ✨ Key Functional Highlights

- **Role-Based Access & Authentication (`Login`):** Differentiates between standard end-users and IT administrators using dedicated `User` and `Role` domain entities.
- **End-to-End Ticket Lifecycle (`RaiseRequest`, `ViewServiceRequests`, `ReOpenRequest`, `DeleteRequest`):** Supports creating new IT tickets, viewing active and historical statuses, reopening closed requests, and removing invalid entries.
- **Fast Ticket Lookup (`SearchRequest`):** Dedicated search interface to locate service requests quickly.
- **Admin Management Queue (`AdminViewServiceRequests`):** Centralized administrative view for triaging and managing organization-wide IT requests.
- **Clean Layered Architecture:** Separates REST API endpoints (`ITSRPAPIController`), business/data persistence (`Capstone.DAL`), and the single-page React frontend (`Capstone.React`).

---

## 📁 Solution Structure

```text
capstone/
├── Capstone.API/                                   # ASP.NET Core Web API Layer
│   ├── Controllers/
│   │   └── ITSRPAPIController.cs                   # REST endpoints for IT service requests & auth
│   ├── Program.cs                                  # API startup, DI, CORS, and middleware config
│   ├── appsettings.json                            # Application & SQLite connection settings
│   └── Capstone.API.http                           # HTTP request test definitions
│
├── Capstone.DAL/                                   # Data Access Layer (Class Library)
│   ├── Database/
│   │   └── ServiceDeskDB.db                        # Embedded SQLite database file
│   ├── Migrations/
│   │   ├── 20260827072113_InitialCreate.cs         # Initial EF Core database schema migration
│   │   └── HelpDeskDbContextModelSnapshot.cs       # Current EF Core model snapshot
│   ├── Model/
│   │   ├── ServiceRequest.cs                       # Core IT ticket entity
│   │   ├── Status.cs                               # Ticket status lookup entity
│   │   ├── User.cs                                 # User account entity
│   │   └── Role.cs                                 # User role entity (Admin / User)
│   └── Repository/
│       ├── HelpDeskDbContext.cs                    # EF Core DbContext for SQLite
│       ├── IRepository.cs                          # Repository interface contract
│       └── Repository.cs                           # Concrete data access implementation
│
├── Capstone.React/                                 # React + Vite Frontend Application
│   ├── src/
│   │   ├── Login.jsx / Login.css                   # User & Admin authentication view
│   │   ├── RaiseRequest.jsx / .css                 # Create new IT service request form
│   │   ├── ViewServiceRequests.jsx / .css          # User ticket dashboard & status tracker
│   │   ├── AdminViewServiceRequests.jsx / .css     # Admin ticket management console
│   │   ├── SearchRequest.jsx / .css                # Ticket search interface
│   │   ├── ReOpenRequest.jsx / .css                # Reopen closed service requests
│   │   ├── DeleteRequest.jsx / .css                # Delete service requests
│   │   ├── App.jsx / App.css                       # Main routing & layout container
│   │   └── main.jsx                                # React DOM entry point
│   ├── package.json                                # Frontend dependencies & npm scripts
│   └── vite.config.js                              # Vite bundler & dev server configuration
│
├── Devopes pipeline Document/
│   └── Devops Case study output.pdf                # CI/CD pipeline documentation & case study
├── azure-pipelines.yml                             # Azure DevOps build pipeline definition
└── CapstoneSolution.sln                            # Visual Studio Solution file

```

---

## 🚀 Getting Started

### Prerequisites

* **.NET SDK** (6.0 / 7.0 / 8.0 matching `Capstone.API.csproj` and `Capstone.DAL.csproj`)
* **Node.js** (v18+ recommended) and **npm**
* **Visual Studio 2022** or **VS Code**

### 1. Clone the Repository

```bash
git clone [https://github.com/kiranreddy4433E/YOUR_REPO_NAME.git](https://github.com/kiranreddy4433E/YOUR_REPO_NAME.git)
cd YOUR_REPO_NAME

```

### 2. Run the Backend API (`Capstone.API`)

1. Navigate to the API project directory:
```bash
cd Capstone.API

```


2. *(Optional)* Verify or apply Entity Framework Core migrations against SQLite:
```bash
dotnet ef database update --project ../Capstone.DAL

```


3. Start the ASP.NET Core Web API:
```bash
dotnet run

```


The API will start locally (check the terminal output or `Properties/launchSettings.json` for the exact `http://localhost:<port>` URL).

### 3. Run the Frontend App (`Capstone.React`)

1. Open a second terminal and navigate to the React project directory:
```bash
cd Capstone.React

```


2. Install dependencies:
```bash
npm install

```


3. Start the Vite development server:
```bash
npm run dev

```


4. Open the local URL shown in the terminal (typically `http://localhost:5173`) in your browser.

---

## 👤 Author

**Kiran Reddy**

* GitHub: [@kiranreddy4433E](https://github.com/kiranreddy4433E)

```

```
