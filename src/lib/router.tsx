import { createRouter, createRoute, createRootRoute } from '@tanstack/react-router'
import { Layout } from '../components/layout/Layout'

// Import pages
import { Dashboard } from '../pages/dashboard/Dashboard'
import { FuelPurchases } from '../pages/purchases/FuelPurchases'
import { FuelPurchaseForm } from '../pages/purchases/FuelPurchaseForm'
import { Vehicles } from '../pages/vehicles/Vehicles'
import { VehicleForm } from '../pages/vehicles/VehicleForm'
import { Employees } from '../pages/employees/Employees'
import { EmployeeForm } from '../pages/employees/EmployeeForm'
import { Reports } from '../pages/reports/Reports'
import { Settings } from '../pages/settings/Settings'

// Root route
const rootRoute = createRootRoute({
  component: Layout,
})

// Dashboard route
const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Dashboard,
})

// Fuel Purchase routes
const fuelPurchasesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/purchases',
  component: FuelPurchases,
})

const fuelPurchaseFormRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/purchases/new',
  component: () => <FuelPurchaseForm />,
})

const fuelPurchaseEditRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/purchases/$id/edit',
  component: () => <FuelPurchaseForm />,
})

// Vehicle routes
const vehiclesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/vehicles',
  component: Vehicles,
})

const vehicleFormRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/vehicles/new',
  component: () => <VehicleForm />,
})

const vehicleEditRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/vehicles/$id/edit',
  component: () => <VehicleForm />,
})

// Employee routes
const employeesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/employees',
  component: Employees,
})

const employeeFormRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/employees/new',
  component: () => <EmployeeForm />,
})

const employeeEditRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/employees/$id/edit',
  component: () => <EmployeeForm />,
})

// Reports route
const reportsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/reports',
  component: Reports,
})

// Settings route
const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/settings',
  component: Settings,
})

// Create the route tree
const routeTree = rootRoute.addChildren([
  dashboardRoute,
  fuelPurchasesRoute,
  fuelPurchaseFormRoute,
  fuelPurchaseEditRoute,
  vehiclesRoute,
  vehicleFormRoute,
  vehicleEditRoute,
  employeesRoute,
  employeeFormRoute,
  employeeEditRoute,
  reportsRoute,
  settingsRoute,
])

// Create the router
export const router = createRouter({ routeTree })

// Register the router instance for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}