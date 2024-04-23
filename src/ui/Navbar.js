"use client";
import React, { useState, useEffect, useRef } from "react";
import styles from "./Navbar.module.css";
import Image from "next/image";

export default function Navbar() {
    const [showProfile, setShowProfile] = useState(false);
    const profileRef = useRef(null);

    const toggleUser = (e) => {
        e.stopPropagation();
        if (showProfile) {
            setShowProfile(false);
        } else {
            setShowProfile(true);
        }
    };

    useEffect(() => {
        function handleClickOutside(event) {
            if (
                profileRef.current &&
                !profileRef.current.contains(event.target)
            ) {
                setShowProfile(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [profileRef]);

    return (
        <div className={styles.navbar_container}>
            <div className={styles.navbar_content}>
                <p>Harry Porter</p>

                <div
                    className={styles.user_image}
                    style={{
                        objectFit: "contain",
                        borderRadius: "50%",
                    }}
                    onClick={toggleUser}
                >
                    <Image
                        src="/images/user.png"
                        width={50}
                        height={50}
                        style={{
                            objectFit: "contain",
                            borderRadius: "50%",
                        }}
                    />
                </div>
                {showProfile && (
                    <div ref={profileRef} className={styles.user_profile}>
                        <div
                            className={styles.user_image}
                            style={{
                                objectFit: "contain",
                                borderRadius: "50%",
                            }}
                        >
                            <Image
                                src="/images/user.png"
                                width={50}
                                height={50}
                                style={{
                                    objectFit: "contain",
                                    borderRadius: "50%",
                                }}
                            />
                        </div>
                        <h3>Harry Porter</h3>
                    </div>
                )}
            </div>
        </div>
    );
}
