
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Warehouse,
  Users,
  Receipt,
  RotateCcw,
  Truck,
  ChartNoAxesCombined,
  Settings,
} from "lucide-react";

export const navigation = [
  
  {
    title: "Overview",
    items: [
      {
        title: "Dashboard",
        url: "/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "Management",
    items: [
      { title: "Point of Sale", url: "/pos", icon: ShoppingCart },
      { title: "Products", url: "/products", icon: Package },
      { title: "Inventory", url: "/inventory", icon: Warehouse },
      { title: "Customers", url: "/customers", icon: Users },
      { title: "Sales", url: "/sales", icon: Receipt },
      { title: "Returns", url: "/returns", icon: RotateCcw },
      { title: "Purchases", url: "/purchases", icon: Truck },
    ],
  },
  {
    title: "Insights",
    items: [
      {
        title: "Reports",
        url: "/reports",
        icon: ChartNoAxesCombined,
      },
    ],
  },
  {
    title: "System",
    items: [
      { title: "Settings", url: "/settings", icon: Settings },
    ],
  },
];
