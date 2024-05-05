import styles from "./dashboard-statistics.module.css";
import StatisticItem from "./StatisticItem";

const DashbaordStatistics = () => {
    return (
        <div className={styles["statistics_container"]}>
            <h2> Dashbaord</h2>
            <div className={styles["statistics_section"]}>
                <StatisticItem
                    iconSrc="/images/Total.png"
                    label="Total"
                    value="80,089"
                    href="/categories"
                />
                <StatisticItem
                    iconSrc="/images/Unprocessed.png"
                    label="Unprocessed"
                    value="53,089"
                    href="/categories"
                />
                <StatisticItem
                    iconSrc="/images/Send.png"
                    label="Send"
                    value="43,089"
                    href="/categories"
                />
                <StatisticItem
                    iconSrc="/images/Archived.png"
                    label="Archived"
                    value="23,089"
                    href="/categories"
                />
                <StatisticItem
                    iconSrc="/images/Unreachable.png"
                    label="Unreachable"
                    value="21,089"
                    href="/categories"
                />
            </div>
        </div>
    );
};

export default DashbaordStatistics;
