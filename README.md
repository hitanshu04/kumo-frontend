# ☁️ Kumo FinOps Engine - Frontend

<img width="1903" height="785" alt="Screenshot 2026-02-10 174901" src="https://github.com/user-attachments/assets/6d0a73e2-cda9-4c01-9ac9-348dc271fac2" />

> _Real-time anomaly detection dashboard visualizing cloud costs._

### 🚀 Live Demo: https://kumo-frontend.vercel.app

## 💡 What is Kumo?

Kumo is a **Real-time Cloud Cost Anomaly Detection Platform**. It helps DevOps teams and CFOs detect accidental spending spikes or potential billing fraud on AWS/Azure instantly.

Unlike traditional dashboards that just show history, **Kumo acts as a guard dog**, analyzing every transaction in real-time using statistical algorithms and alerting admins via Slack immediately.

## 🔥 Key Features

- **📊 Real-time Visualization:** Built with **Next.js** and **Recharts** to visualize spending vs. average baseline.
- **🚨 Instant Anomaly Detection:** Frontend communicates with a Python/FastAPI engine to flag outliers (Z-Score Logic).
- **🔔 Slack Integration:** Triggers automated alerts to the admin workspace when a threshold is breached.
- **🎨 Glassmorphism UI:** Modern, responsive, and intuitive interface designed for engineers.

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS (Glassmorphism effects)
- **Charts:** Recharts
- **Icons:** Lucide-React
- **Deployment:** Vercel (Edge Network)

## ⚡ Getting Started locally

1. Clone the repository:
   ```bash
   git clone (https://github.com/hitanshu04/kumo-frontend.git)
   ```
2. Install dependencies:
   npm install
3. Run the development server:
   npm run dev
4. Open http://localhost:3000 to view the dashboard

---

## 🔗 Project Links

Looking for the Backend API logic?  
👉 **[View Backend Repository (Kumo Engine)](https://github.com/hitanshu04/kumo-finops-engine)**

Built with ❤️ by Hitanshu Kumar Singh
