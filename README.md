# 🧩 Kanban board

## 🚀 Project Overview

This project is a high-performance **Kanban-style To-Do Dashboard** built using **React + Vite**. It mimics professional tools like Jira, featuring a clean interface for managing tasks through different stages: **Backlog**, **In Progress**, **Review**, and **Done**.

### 🌟 Key Enhancements Made
*   **Modern UI Redesign:** Fully revamped styling using **Material UI (MUI)** with a premium, clean aesthetic.
*   **Priority System:** Tasks now include color-coded priority badges (**High**, **Medium**, **Low**).
*   **Smart Modals:** Fully custom "Add Task" and "Edit Task" modals with persistent states and sleek transitions.
*   **Performance:** Integrated **Infinite Scroll** and optimized drag-and-drop mechanics.

---

## 🌐 Deployment

🔗 **Live Demo:** [View Main App](https://kanban-board-frontend-assessment.vercel.app/)

🔗 **GitHub Repository:** [Source Code](https://github.com/mohamed-h-rabie/Kanban-board-Frontend-Assessment-)

---

## 🧠 Features

### 🖥️ Main Dashboard
✅ **4-Column Workflow:** Backlog, In Progress, Review, and Done.  
✅ **Full CRUD:** Create, read, update, and delete tasks seamlessly.  
✅ **Advanced Drag & Drop:** Move tasks between columns with smooth animations (using `@hello-pangea/dnd`).  
✅ **Infinite Scrolling:** Each column supports lazy-loading to handle large datasets efficiently.  
✅ **Real-time Search:** Filter tasks instantly by title or description.  
✅ **State Persistence:** Managed with **Zustand** for global state and **React Query** for server state/caching.  
✅ **Responsive Design:** Optimized for Desktop, Tablet, and Mobile views.

---

## ⚙️ Tech Stack

| Category | Tool |
|-----------|------|
| **Frontend Framework** | React 19 (Vite) |
| **Logic & State** | Zustand |
| **Data Fetching** | React Query (TanStack) |
| **Styling** | Material UI (MUI) 7 |
| **Backend (Mock)** | json-server |

---

## ⚡ Deployment & Running Locally

### 🧱 Prerequisites

Ensure you have the following installed:
- **Node.js** (v18+)
- **npm**, **pnpm**, or **yarn**

### 1️⃣ Installation

```bash
# Clone the repository
git clone https://github.com/mohamed-h-rabie/Kanban-board-Frontend-Assessment-.git

# Navigate to project folder
cd Kanban-board-Frontend-Assessment-

# Install dependencies
npm install
```

### 2️⃣ Run the Application

To run the project properly, you need to start both the mock backend and the frontend:

**Start Mock Server (Backend):**
```bash
npx json-server --watch db.json --port 4000
```

**Start Vite App (Frontend):**
```bash
npm run dev
```

---

## 🛡️ License

This project was built as part of a Frontend Developer Assessment.
