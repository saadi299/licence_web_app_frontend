"use client";
import Footer from "@/ui/Footer";
import Navbar from "@/ui/Navbar";
import DashbaordStatistics from "@/ui/dashboard/dashboard-statistics";
import SideNav from "@/ui/dashboard/sidenav";
import SidenavMobile from "@/ui/dashboard/sidenavMobile";
import styles from "./layout.module.css";
import React, { useState } from "react";
import Image from "next/image";

export default function DashboardLayout({ children }) {
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

    const toggleSidebar = () => {
        setIsSidebarCollapsed(!isSidebarCollapsed);
    };

    const toggleMobileSidebar = () => {
        console.log("clickmobile");
        setIsMobileSidebarOpen(!isMobileSidebarOpen);
    };
    const closeMobileSidebar = () => {
        setIsMobileSidebarOpen(false);
    };

    return (
        <div className={styles["layout_container"]}>
            <div
                className={`${styles["sidebar"]} ${
                    isSidebarCollapsed ? styles["collapsed"] : ""
                }`}
            >
                <SideNav toggleSidebar={toggleSidebar} />
            </div>

            <div
                className={`${styles["main_section"]} ${
                    isSidebarCollapsed ? styles["expanded"] : ""
                }`}
            >
                <div className={styles["navbar_section"]}>
                    <div className={styles["navbar_toggle"]}>
                        <Image
                            src="/images/Menubar.png"
                            width={28}
                            height={20}
                            onClick={toggleSidebar}
                            className={styles["navbar_toggle_image"]}
                            alt="ham"
                        />
                    </div>
                    <div
                        className={styles["sidebar_mobile"]}
                        onClick={toggleMobileSidebar}
                    >
                        <Image
                            src="/images/Menubar.png"
                            width={28}
                            height={20}
                            alt="ham"
                        />
                    </div>

                    <Navbar />
                </div>

                <DashbaordStatistics />
                {children}
                <Footer />
            </div>
            <div
                className={`${styles["sidebar_mobile_container"]} ${
                    isMobileSidebarOpen ? styles["open"] : ""
                }`}
            >
                <SidenavMobile closeMobileSidebar={closeMobileSidebar} />
            </div>
        </div>
    );
}
