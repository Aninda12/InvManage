# Inventory Management System

A comprehensive inventory management solution built with Next.js and Express.js for Indian material businesses. This system addresses common inventory visibility issues through real-time tracking, analytics, and automated alerts.

Github link: https://github.com/Aninda12/InvManage.git
## Architecture

- **Frontend**: Next.js with TypeScript, Tailwind CSS
- **Backend**: Express.js server handling API requests
- **Data**: JSON file-based storage (can be extended to database)

## Features

## Dashboard Overview
- Real-time inventory statistics
- Active alerts summary
- Recent inventory items
- Total inventory value tracking

## Inventory Management
- Add, edit, and delete inventory items
- Track quantity, pricing, and supplier information
- Automatic low-stock status detection
- Category-based organization

## Analytics Dashboard
- Sales velocity tracking
- Profit margin analysis
- Stock level monitoring
- Damaged inventory visualization
- Interactive charts and graphs

## Automated Alerts
- Low stock notifications
- Damaged goods alerts
- Real-time alert dashboard
- Configurable thresholds

## Technology Stack

- **Frontend**: Next.js 16 with React 19
- **Backend**: Express.js server
- **Styling**: Tailwind CSS
- **Charts**: ApexCharts
- **Data Storage**: JSON file (easily replaceable with database)
- **TypeScript**: Full type safety

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd inventory-management-system
```

2. Install dependencies for both frontend and backend:
```bash
npm install
cd server
npm install
cd ..
```

3. Start the development servers (both Next.js and Express):
```bash



npm run dev
```

This will start:
- Next.js frontend on [http://localhost:3000](http://localhost:3000)
- Express backend on [http://localhost:3001](http://localhost:3001)

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Authentication (file-based prototype)

A simple username/password authentication is implemented using a JSON file at `data/users.json` for prototyping.

- Register: `POST /api/auth/register` (body: `{ name, email, password }`) — returns created user and sets an httpOnly JWT cookie
- Login: `POST /api/auth/login` (body: `{ email, password }`) — sets httpOnly JWT cookie
- Logout: `POST /api/auth/logout` — clears cookie
- Current user: `GET /api/auth/me` — returns `{ user: { id, email, name } }` or `{ user: null }`

Note: Using a JSON file is suitable for development/prototyping. For production, switch to a proper database (SQLite, Postgres, etc.) and secure secret management.

## API Endpoints

- `GET /api/inventory` - Get all inventory items
- `POST /api/inventory` - Add new inventory item
- `GET /api/inventory/[id]` - Get specific item
- `PUT /api/inventory/[id]` - Update item
- `DELETE /api/inventory/[id]` - Delete item
- `GET /api/alerts` - Get active alerts

## Project Structure

```
src/
├── app/
│   ├── api/                 # API routes
│   ├── inventory/           # Inventory management page
│   ├── analytics/           # Analytics dashboard
│   ├── alerts/              # Alerts page
│   └── (home)/              # Dashboard overview
├── components/
│   ├── Charts/              # Chart components
│   ├── Tables/              # Table components
│   └── ui/                  # UI components
├── data/
│   └── inventory.json       # Inventory data storage
└── types/                   # TypeScript definitions
```

## Key Components

### InventoryForm
Form for adding new inventory items with validation.

### InventoryTable
Displays inventory items with edit/delete actions.

### InventoryAnalytics
Charts showing sales velocity, profit margins, and stock levels.

### InventoryAlerts
Displays active alerts for low stock and damaged items.

## Business Problem Solved

This system addresses the core inventory visibility issues faced by Indian material businesses:

1. **Dead Inventory**: Analytics help identify slow-moving items
2. **Stockouts**: Automated alerts prevent stock shortages
3. **Damaged Goods**: Tracking system for damaged inventory
4. **Profit Optimization**: Performance analytics for better decision making
5. **Operational Efficiency**: Real-time visibility across the business

## Assumptions

- Businesses have basic computer infrastructure
- Staff training for digital tools adoption
- Initial data migration from existing systems
- Reliable internet connectivity for real-time updates

## Future Enhancements

- Database integration (MongoDB/PostgreSQL)
- User authentication and role management
- Barcode/RFID integration
- Mobile app companion
- Supplier integration APIs
- Advanced forecasting algorithms
- Multi-location support

