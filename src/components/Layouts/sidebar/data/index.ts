import * as Icons from "../icons";

export const NAV_DATA = [
  {
    label: "MAIN MENU",
    items: [
      {
        title: "Dashboard",
        icon: Icons.HomeIcon,
        items: [
          {
            title: "Overview",
            url: "/dashboard",
          },
        ],
      },
      {
        title: "Inventory",
        icon: Icons.Table,
        items: [
          {
            title: "Management",
            url: "/inventory",
          },
          {
            title: "Analytics",
            url: "/analytics",
          },
          {
            title: "Alerts",
            url: "/alerts",
          },
        ],
      },
    ],
  },
];
