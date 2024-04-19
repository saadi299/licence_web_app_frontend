import Footer from "@/ui/Footer";
import Navbar from "@/ui/Navbar";
import DashbaordStatistics from "@/ui/dashboard/dashboard-statistics";
import SideNav from "@/ui/dashboard/sidenav";

export default function DashboardLayout({
    children, // will be a page or nested layout
}) {
    return (
        <div style={{ width: "100%", display: "flex", height: "100vh" }}>
            <div>
                <SideNav />
            </div>
            <div
                style={{
                    flex: "70%",
                    flexGrow: 1,
                    overflowY: "auto",
                }}
            >
                <Navbar />
                <DashbaordStatistics />
                {children}
                <Footer />
            </div>
        </div>
    );
}
