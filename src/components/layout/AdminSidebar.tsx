import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  BarChart3,
  Settings,
  Activity,
  LogOut,
  Menu
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";
import { motion, AnimatePresence } from "framer-motion";

interface SidebarProps {
  userRole: 'Admin' | 'Editor' | 'Viewer';
}

export function AdminSidebar({ userRole }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const { logout } = useAuth();

  const navItems = [
    {
      title: "Dashboard",
      href: "/admin",
      icon: LayoutDashboard,
      roles: ['Admin', 'Editor', 'Viewer']
    },
    {
      title: "User Management",
      href: "/admin/users",
      icon: Users,
      roles: ['Admin']
    },
    {
      title: "Analytics",
      href: "/admin/analytics",
      icon: BarChart3,
      roles: ['Admin', 'Editor']
    },
    {
      title: "Activity Logs",
      href: "/admin/activity",
      icon: Activity,
      roles: ['Admin', 'Editor']
    },
    {
      title: "Settings",
      href: "/admin/settings",
      icon: Settings,
      roles: ['Admin']
    }
  ];

  const visibleItems = navItems.filter(item => item.roles.includes(userRole));

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 64 : 256 }}
      transition={{ type: "spring", stiffness: 260, damping: 30 }}
      className={cn(
        "sticky top-0 h-screen bg-admin-sidebar text-white flex flex-col border-r border-admin-sidebar-hover",
        "will-change-[width] z-40"
      )}
      style={{ width: collapsed ? 64 : 256 }}
    >
      {/* Header */}
      <div className="p-4 border-b border-admin-sidebar-hover flex items-center justify-between">
        <AnimatePresence initial={false}>
          {!collapsed && (
            <motion.h1
              key="title"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              className="text-xl font-bold"
            >
              Admin Panel
            </motion.h1>
          )}
        </AnimatePresence>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className="text-white hover:bg-admin-sidebar-hover"
        >
          <motion.span
            animate={{ rotate: collapsed ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="inline-flex"
          >
            <Menu size={20} />
          </motion.span>
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {visibleItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.href;
          
          return (
            <NavLink
              key={item.href}
              to={item.href}
              className={cn(
                "flex items-center px-3 py-2 rounded-lg transition-colors",
                "hover:bg-admin-sidebar-hover",
                isActive ? "bg-admin-accent text-white" : "text-admin-text-light"
              )}
            >
              <Icon size={20} className="shrink-0" />
              <AnimatePresence initial={false}>
                {!collapsed && (
                  <motion.span
                    key={`${item.href}-label`}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    className="ml-3 font-medium"
                  >
                    {item.title}
                  </motion.span>
                )}
              </AnimatePresence>
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-admin-sidebar-hover">
        <Button
          variant="ghost"
          onClick={logout}
          className={cn(
            "w-full justify-start text-admin-text-light hover:bg-admin-sidebar-hover hover:text-white",
            collapsed && "justify-center"
          )}
        >
          <LogOut size={20} />
          <AnimatePresence initial={false}>
            {!collapsed && (
              <motion.span
                key="logout-label"
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -6 }}
                className="ml-3"
              >
                Logout
              </motion.span>
            )}
          </AnimatePresence>
        </Button>
      </div>
    </motion.aside>
  );
}