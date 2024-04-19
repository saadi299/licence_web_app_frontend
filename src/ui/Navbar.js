import React from "react";
import styles from "./Navbar.module.css";
import Image from "next/image";

export default function () {
    return (
        <div className={styles["navbar_container"]}>
            <div className={styles["navbar_content"]}>
                <p>Harry Porter</p>
                {/* <Image
                    src="/user.png"
                    width={50}
                    height={40}
                
                    className={styles["user_image"]}
                /> */}
                <div
                    className={styles["user_image"]}
                    style={{
                        objectFit: "contain",
                        borderRadius: "50%",
                    }}
                >
                    <Image
                        src="/user.png"
                        width={50}
                        height={50}
                        style={{
                            objectFit: "contain",
                            borderRadius: "50%",
                        }}
                    />
                </div>
            </div>
        </div>
    );
}
