import Header from "@/components/Header";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="py-4 text-center border-t border-border bg-card/50">
        <p className="text-muted-foreground text-sm">
          © 2026 by adTori. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default Layout;
