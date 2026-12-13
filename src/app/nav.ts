import type { IconName } from "../components/icons";

export const nav = [
  {
    title: "platform",
    items: [
      { key: "overview", path: "/", icon: "home" },
      { key: "organisations", path: "/organisations", icon: "building" },
      { key: "users", path: "/users", icon: "people" },
    ],
  },
  {
    title: "billing",
    items: [
      { key: "subscriptions", path: "/subscriptions", icon: "card" },
      { key: "plans", path: "/plans", icon: "box" },
      { key: "invoices", path: "/invoices", icon: "file" },
      { key: "gateways", path: "/gateways", icon: "wallet" },
    ],
  },
  {
    title: "system",
    items: [
      { key: "usage", path: "/usage", icon: "chart" },
      { key: "audit", path: "/audit", icon: "clock" },
    ],
  },
] as const satisfies readonly {
  title: string;
  items: readonly { key: string; path: string; icon: IconName }[];
}[];
