import Sidebar from "./Sidebar";
import Header from "./Header";

export default function DashboardShell({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen flex flex-col md:flex-row">
            <Sidebar />
            <main className="flex-1 overflow-y-auto">
                <Header />
                <div className="p-6 space-y-6">{children}</div>
            </main>
        </div>
    );
}
