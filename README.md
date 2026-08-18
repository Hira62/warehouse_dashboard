# NexaWMS

A modern warehouse management dashboard built with React — real-time inventory tracking, order pipeline management, warehouse floor mapping, staff scheduling, analytics, and an AI assistant, all in one interface.

![Dashboard](screenshots/dashboard.png)

## Features

- **Dashboard** — live KPIs (SKUs in stock, orders today, delayed shipments, utilization), throughput and order-status charts, and a real-time activity feed
- **Inventory** — searchable, filterable stock table with per-item status (in stock / low / critical / overstock) and AI-generated restock suggestions
- **Orders** — a Kanban-style pipeline (Pending → Picking → Packing → Shipped → Returned) with priority flags and SLA countdowns
- **Warehouse Map** — an interactive floor plan with clickable zones, live occupancy heat map, and a zone summary panel
- **Employees** — team roster with per-employee performance stats and a weekly shift schedule
- **Analytics** — inventory turnover, order accuracy, processing time, category mix, and an AI-driven demand forecast
- **Reports** — generate, preview, and download inventory/orders/employee/warehouse reports
- **Settings** — profile, appearance, notification preferences, and warehouse configuration
- **AI Assistant** — a slide-out panel connected to live warehouse data for quick, natural-language answers

## Tech Stack

- [React 18](https://react.dev/) with [React Router](https://reactrouter.com/)
- [Vite](https://vitejs.dev/) for tooling and dev server
- [Chart.js](https://www.chartjs.org/) via `react-chartjs-2` for data visualization
- Plain CSS (no framework) for a fully custom, dark-mode-first UI

## Screenshots

| Inventory | Order Pipeline |
|---|---|
| ![Inventory](screenshots/inventory.png) | ![Orders](screenshots/orders.png) |

| Warehouse Map | Analytics |
|---|---|
| ![Warehouse Map](screenshots/warehouse-map.png) | ![Analytics](screenshots/analytics.png) |

| Employees | AI Assistant |
|---|---|
| ![Employees](screenshots/employees.png) | ![AI Assistant](screenshots/ai-assistant.png) |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+
- npm

### Installation

```bash
git clone https://github.com/<your-username>/nexawms.git
cd nexawms
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

### Production Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/     # Sidebar, Topbar, AI Assistant panel
├── context/        # Global app state (dark mode, sidebar, etc.)
├── data/           # Mock data and constants powering the demo
├── pages/          # Dashboard, Inventory, Orders, Warehouse Map,
│                   # Employees, Analytics, Reports, Settings
├── App.jsx         # Route definitions
└── main.jsx        # Entry point
```

## License

This project is available under the [MIT License](LICENSE).
# warehouse_dashboard
