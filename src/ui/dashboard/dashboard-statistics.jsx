import styles from "./dashboard-statistics.module.css";
import StatisticItem from "./StatisticItem";

const DashbaordStatistics = () => {
    return (
        <div className={styles["statistics_container"]}>
            <h2> Dashbaord</h2>
            <div className={styles["statistics_section"]}>
                <StatisticItem
                    iconSrc="/Total.png"
                    label="Total"
                    value="80,089"
                    href="/categories"
                />
                <StatisticItem
                    iconSrc="/Unprocessed.png"
                    label="Unprocessed"
                    value="53,089"
                    href="/categories"
                />
                <StatisticItem
                    iconSrc="/Send.png"
                    label="Send"
                    value="43,089"
                    href="/categories"
                />
                <StatisticItem
                    iconSrc="/Archived.png"
                    label="Archived"
                    value="23,089"
                    href="/categories"
                />
            </div>
        </div>
    );
};

export default DashbaordStatistics;
