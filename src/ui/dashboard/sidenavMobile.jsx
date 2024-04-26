"use client";
import React, { useState } from "react";
import styles from "./sidenavMobile.module.css";
import Link from "next/link";
import Image from "next/image";

export default function sidenavMobile({ closeMobileSidebar }) {
    const [showListLink, setShowListLink] = useState(false);

    const toggleListLink = () => {
        setShowListLink(!showListLink);
    };

    return (
        <div className={styles["navbar_container"]}>
            <div className={styles["inner_container"]}>
                <div className={styles["hamburger_title"]}>
                    <Image src="/images/Logoicon.png" width={80} height={25} />
                </div>
                <p
                    onClick={closeMobileSidebar}
                    className={styles["sidebar_close"]}
                >
                    &times;
                </p>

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
                        <Link
                            href="/categories"
                            className={styles["main_menu"]}
                        >
                            <Image
                                src="/images/Categories.png"
                                width={30}
                                height={30}
                                alt=""
                            />
                            <p>Categories</p>
                        </Link>
                    </div>
                </ul>
                <ul className={styles["list_link"]}>
                    <div
                        onClick={toggleListLink}
                        className={styles["main_menu"]}
                    >
                        <Image
                            src="/images/List.png"
                            width={30}
                            height={30}
                            alt=""
                        />
                        <p>List</p>
                    </div>
                    {showListLink && (
                        <div>
                            <li className={styles["all_list_link"]}>All</li>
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
            <div
                className={styles["empty_container"]}
                onClick={closeMobileSidebar}
            ></div>
        </div>
    );
}
