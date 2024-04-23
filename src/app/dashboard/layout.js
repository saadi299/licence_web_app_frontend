"use client";
import Footer from "@/ui/Footer";
import Navbar from "@/ui/Navbar";
import DashbaordStatistics from "@/ui/dashboard/dashboard-statistics";
import SideNav from "@/ui/dashboard/sidenav";
import styles from "./layout.module.css";
import React, { useState } from "react";
import Image from "next/image";

export default function DashboardLayout({
    children, // will be a page or nested layout
}) {
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

    const toggleSidebar = () => {
        console.log("test");
        setIsSidebarCollapsed(!isSidebarCollapsed);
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
                            src="/images/hamburger.png"
                            width={35}
                            height={35}
                            onClick={toggleSidebar}
                            className={styles["navbar_toggle_image"]}
                        />
                    </div>

                    <Navbar />
                </div>
                <DashbaordStatistics />
                {children}
                <Footer />
            </div>
        </div>
    );
}
