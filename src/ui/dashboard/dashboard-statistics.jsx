"use client";
import { useState, useEffect } from "react";
import styles from "./dashboard-statistics.module.css";
import StatisticItem from "./StatisticItem";
import { axiosInstance } from "@/services/axios";
import { useContext } from "react";
import DashboardContext from "@/context/DashBoard/DashboardContext";

const DashbaordStatistics = () => {
    // Context
    const { updateTrigger, triggerToUpdateDashboard } =useContext(DashboardContext);
    const [localDashboardStatCounts, setLocalDashboardStatCounts] = useState(
        {}
    );
    console.log("localDashboardStatCounts", localDashboardStatCounts);

    async function DashboardStats() {
        try {
            const response = await axiosInstance.get(
                "/dashboard/applicant-stats/"
            );
            console.log("response", response);
            if(response.status === 200){
              setLocalDashboardStatCounts(response.data.results);
              // triggerToUpdateDashboard()
            }
            
        } catch (error) {
            console.error("An error occured", error.message);
        }
    }

    // Execute the function to fetch user
    useEffect(() => {
        console.log("Use effect called");
        DashboardStats();
    }, [updateTrigger]);

    return (
        <div className={styles["statistics_container"]}>
            <h2> Dashbaord : {updateTrigger ? "true" : "false"}</h2>


            <div className={styles["statistics_section"]}>
                <StatisticItem
                    iconSrc="/images/Total.png"
                    label="Total"
                    value={localDashboardStatCounts?.total_applicants || "0"}
                    href="/categories"
                />
                <StatisticItem
                    iconSrc="/images/Unprocessed.png"
                    label="Unprocessed"
                    value={localDashboardStatCounts?.total_unprocessed || "0"}
                    href="/categories"
                />
                <StatisticItem
                    iconSrc="/images/Send.png"
                    label="Send"
                    value={localDashboardStatCounts?.total_sent || "0"}
                    href="/categories"
                />
                <StatisticItem
                    iconSrc="/images/Archived.png"
                    label="Archived"
                    value={localDashboardStatCounts?.total_archived || "0"}
                    href="/categories"
                />
                <StatisticItem
                    iconSrc="/images/Unreachable.png"
                    label="Unreachable"
                    value={localDashboardStatCounts?.total_unreachable || "0"}
                    href="/categories"
                />
            </div>
        </div>
    );
};

export default DashbaordStatistics;
