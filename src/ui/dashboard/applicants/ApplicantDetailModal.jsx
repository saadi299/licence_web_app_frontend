import React from "react";
import styles from './ApplicantDetailModal.module.css'

export default function ApplicantDetailModal(props) {
    console.log('props.selectedRowId', props.selectedRowId)
    const closeDetailsModal = () => {
        console.log('here')
        props.setSelectedRowId(null);
        props.setDetailsModalOpen(false);
    };
    return (
        <div
            className={styles["custom_modal_container"]}
            onClick={closeDetailsModal}
        >
            <div className={styles["custom_modal"]}>
                <div className={styles["modal_header"]}>
                    <h2>Details</h2>

                    <p
                        onClick={closeDetailsModal}
                        className={styles["close_button"]}
                    >
                        &#215;
                    </p>
                </div>
                <div className={styles["modal_content"]}>
                    {props.selectedRowId !== null && (
                        <div>
                            <div className={styles["user_licence_status"]}>
                                <p>licence class</p>
                                <p>pending</p>
                            </div>
                            <h3 className={styles["user_name"]}>arkan</h3>
                            <div className={styles["user_address"]}>
                                <p>road 15</p>
                                <p>nikunja, dhaka</p>
                            </div>
                            <div className={styles["user_activity"]}>
                                <p>Activity</p>
                                <div className={styles["user_activity_timing"]}>
                                    <p>Date First Listed on:</p>
                                    <p>first listed date : 1-2-2024</p>
                                </div>

                                <div className={styles["user_activity_timing"]}>
                                    <p>Send 1:</p>
                                    <p>17-02-2022</p>
                                </div>

                                <div className={styles["user_activity_timing"]}>
                                    <p>Send 2 :</p>
                                    <p>19-02-2022</p>
                                </div>
                                <div className={styles["user_activity_timing"]}>
                                    <p>Send 3:</p>
                                    <p>17-02-2023</p>
                                </div>
                                <div className={styles["user_activity_timing"]}>
                                    <p>Send 4:</p>
                                    <p>17-05-2023</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
