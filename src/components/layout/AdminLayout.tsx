import { Outlet, Navigate } from "react-router-dom";
import { AdminSidebar } from "./AdminSidebar";
import { AdminTopbar } from "./AdminTopbar";
import { useAuth } from "@/contexts/AuthContext";

export function AdminLayout() {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen relative flex">
      {/* Animated gradient background layer for dark mode */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 dark:opacity-100"
      >
        <div className="absolute inset-0 [mask-image:radial-gradient(60%_60%_at_50%_40%,black,transparent)]">
          <div className="h-[140%] w-[140%] -left-1/5 -top-1/5 absolute bg-[radial-gradient(circle_at_20%_20%,rgba(59,130,246,0.15),transparent_40%),radial-gradient(circle_at_80%_30%,rgba(168,85,247,0.12),transparent_40%),radial-gradient(circle_at_50%_80%,rgba(16,185,129,0.12),transparent_40%)] animate-[pulse_8s_ease-in-out_infinite]" />
        </div>
      </div>
      <AdminSidebar userRole={user.role} />
      
      <div className="flex-1 flex flex-col">
        <AdminTopbar userRole={user.role} userName={user.name} />
        
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}