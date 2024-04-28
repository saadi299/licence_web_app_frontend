"use client";
import React, { useState } from "react";
import Link from "next/link";
import styles from "./sidenav.module.css";
import Image from "next/image";

const SideNav = ({ toggleSidebar }) => {
    const [showListLink, setShowListLink] = useState(false);

    const toggleListLink = () => {
        setShowListLink(!showListLink);
    };

    return (
        <div className={styles["navbar_container"]}>
            <div className={styles["hamburger_title"]}>
                <Link href="/">
                    <Image
                        src="/images/Logoicon.png"
                        width={130}
                        height={30}
                        alt="ico"
                    />
                </Link>
            </div>

            <ul>
                <div>
                    <Link href="/dashboard" className={styles["main_menu"]}>
                        <Image
                            src="/images/Dashboard.png"
                            width={30}
                            height={30}
                            alt=""
                        />
                        <p>Dashboard</p>
                    </Link>
                </div>
            </ul>
            <ul>
                <div>
                    <Link href="/users" className={styles["main_menu"]}>
                        <Image
                            src="/images/Categories.png"
                            width={30}
                            height={30}
                            alt=""
                        />
                        <p>Users</p>
                    </Link>
                </div>
            </ul>
            <ul className={styles["list_link"]}>
                <div onClick={toggleListLink} className={styles["main_menu"]}>
                    <Image
                        src="/images/List.png"
                        width={30}
                        height={30}
                        alt=""
                    />
                    <p>Individual Applicants</p>
                </div>
                <div className={styles["arrow_icon"]} onClick={toggleListLink}>
                    <Image
                        src="/images/Arrow3.png"
                        width={9}
                        height={5}
                        alt=""
                    />
                </div>
                {showListLink && (
                    <div>
                        <li>All</li>
                        <li>Unprocessed</li>
                        <li>Send</li>
                        <li>Archived</li>
                    </div>
                )}
            </ul>
            <ul>
                <div>
                    <Link href="/settings" className={styles["main_menu"]}>
                        <Image
                            src="/images/Settings.png"
                            width={30}
                            height={30}
                            alt=""
                        />
                        <p>Settings</p>
                    </Link>
                </div>
            </ul>
        </div>
    );
};

export default SideNav;
