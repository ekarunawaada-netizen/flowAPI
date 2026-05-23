import Sidebar from "@/components/layout/Sidebar";

export default function WorkspaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background">
      {/* Sidebar navigation */}
      <Sidebar />

      {/* Main workspace container */}
      <div className="flex-1 min-h-screen flex flex-col md:pl-64 overflow-x-hidden">
        {children}
      </div>
    </div>
  );
}
