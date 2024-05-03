"use client";
import MUIDataTable from "mui-datatables";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import styles from "./page.module.css";
import { useEffect, useState, useRef } from "react";
// import usersData from "../../../../../../public/data/usersData.json";
// import Image from "next/image";
import DeleteIcon from "@mui/icons-material/Delete";
import InfoIcon from "@mui/icons-material/Info";
import AttachEmailIcon from "@mui/icons-material/AttachEmail";
// import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import IsAuth from "../../../../../../utils/isAuth";
import { axiosInstance } from "@/services/axios";
import axios from "axios";
import TokenService from "@/services/tokenService";
import ApplicantDetailModal from "@/ui/dashboard/applicants/ApplicantDetailModal";
import { Box, Button, Select, styled } from "@mui/material";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";

import Alert from "@mui/material/Alert";

const getMuiTheme = () =>
    createTheme({
        components: {
            MUIDataTablePagination: {
                styleOverrides: {
                    root: {
                        color: "#000",

                        borderTop: "none",
                        boxShadow: "none",
                        textAlign: "center",
                    },
                    toolbar: {
                        width: "100%",
                        display: "flex",
                        justifyContent: "flex-start",
                    },
                    navContainer: {
                        justifyContent: "flex-start",
                    },
                    active: {
                        color: "#fff",
                    },
                },
            },
        },
    });

const StyledErrorAlert = styled(Alert)`
    &.slide-in {
        animation: slideIn 0.3s ease-in-out;
    }

    &.slide-out {
        animation: slideOut 0.3s ease-in-out;
    }
`;

const StyledSuccessAlert = styled(Alert)`
    &.slide-in {
        animation: slideIn 0.3s ease-in-out;
    }

    &.slide-out {
        animation: slideOut 0.3s ease-in-out;
    }
`;

const AllIndividualApplicantsList = () => {
    // const [data, setData] = useState([]);
    const [showSuccessSnackbar, setShowSuccessSnackbar] = useState(false);
    const [selectedRowId, setSelectedRowId] = useState(null);
    const [detailsModalOpen, setDetailsModalOpen] = useState(false);
    const [showDropdownMonth, setShowDropdownMonth] = useState(false);
    const [selectedMonth, setSelectedMonth] = useState(null);
    const dropdownRef = useRef(null);

    // API
    const [localApplicantsData, setLocalApplicantsData] = useState([]);
    console.log("localApplicantsData", localApplicantsData);

    const toggleDropdownMonth = () => {
        setShowDropdownMonth(!showDropdownMonth);
    };

    const toggleMonthSelect = (month) => {
        setSelectedMonth(month);
        setShowDropdownMonth(false);
    };

    useEffect(() => {
        const closeDropdownMonth = (event) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setShowDropdownMonth(false);
            }
        };

        document.addEventListener("mousedown", closeDropdownMonth);

        return () => {
            document.removeEventListener("mousedown", closeDropdownMonth);
        };
    }, []);

    const months = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
    ];

    const viewDetailsData = (index) => {
        setSelectedRowId(index);
        setDetailsModalOpen(true);
    };

    const deleteRow = (index) => {
        console.log("deleteRow", index);
    };

    const getStatusCellStyle = (status) => {
        let backgroundColor, fontColor;

        switch (status) {
            case "archived":
                backgroundColor = "#FFDDDD";
                fontColor = "#AA4545";
                break;
            case "Unprocessed":
                backgroundColor = "#F2ECFF";
                fontColor = "#8A45AA";
                break;
            case "sent":
                backgroundColor = "#E8FFEE";
                fontColor = "#45AA6D";
                break;
            case "Send 2":
                backgroundColor = "#B8FFCC";
                fontColor = "#45AA6D";
                break;
            default:
                backgroundColor = "inherit";
                fontColor = "inherit";
        }

        return {
            backgroundColor,
            color: fontColor,
            // padding: "5px 10px",
            borderRadius: "5px",
        };
    };

    const columns = [
        {
            name: "id",
            label: "ID",
            options: {
                display: false,
            },
        },
        {
            name: "name",
            label: "Name",
        },
        {
            name: "preferredName",
            label: "Preferred Name",
        },
        {
            name: "licence",
            label: "Licence",
        },
        {
            name: "status",
            label: "Status",

            options: {
                customBodyRender: (value) => {
                    return <div style={getStatusCellStyle(value)}>{value}</div>;
                },
            },
        },
        {
            name: "sentCount",
            label: "Count",
        },
        {
            name: "street",
            label: "Address",
        },
        {
            name: "suburb",
            label: "Suburb",
        },
        {
            name: "city",
            label: "City",
        },
        {
            name: "postCode",
            label: "Post Code",
        },
        {
            name: "date_first_listed_on_website",
            label: "Date First Listed on",
        },

        {
            name: "action",
            label: "Action",

            options: {
                customBodyRender: (value, tableMeta) => {
                    return (
                        <div className={styles["action_icon"]}>
                            <InfoIcon
                                onClick={() =>
                                    viewDetailsData(tableMeta.rowData[0])
                                }
                                style={{ color: "#9B45BD", cursor: "pointer" }}
                            />

                            <DeleteIcon
                                onClick={() => deleteRow(tableMeta.rowData[0])}
                                style={{ color: "#C35F4F", cursor: "pointer" }}
                            />
                        </div>
                    );
                },
            },
        },
    ];
    const CustomToolbar = () => (
        <>
            <button
                className={styles["dropdown_month"]}
                onClick={toggleDropdownMonth}
            >
                <p>{selectedMonth ? selectedMonth : "Monthly"}</p>

                {showDropdownMonth ? (
                    <KeyboardArrowUpIcon />
                ) : (
                    <KeyboardArrowDownIcon />
                )}
            </button>
            {showDropdownMonth && (
                <div
                    ref={dropdownRef}
                    className={styles["dropdown_month_select_section"]}
                >
                    {months.map((month, index) => (
                        <div
                            key={index}
                            className={styles["dropdown_item"]}
                            onClick={() => toggleMonthSelect(month)}
                        >
                            {month}
                        </div>
                    ))}
                </div>
            )}
        </>
    );

    // Action Handler

    const handleDeleteMultipleCheckedIds = (selectedIds, setSelectedRows) => {
        // Perform deletion logic using selectedIds
        console.log("Selected IDs to delete:", selectedIds);
    };

    const handleLetterSendMultipleCheckedIds = async (
        selectedIds,
        setSelectedRows
    ) => {
        // Perform email sending logic using selectedIds
        console.log("Sending emails to IDs:", selectedIds);
        try {
            const response = await axiosInstance.post(
                "/licence-applicants/individual/letter/send/",
                { applicantIds: selectedIds }
            );
            console.log("response", response);
            if (response && response.status === 200) {
                setShowSuccessSnackbar(true);
            }
        } catch (error) {
            console.error("An error occured", error.message);
        }
    };

    const options = {
        filterType: "checkbox",
        download: true,
        print: true,
        search: true,
        pagination: true,
        viewColumns: true,
        // customToolbar: () => <CustomToolbar />,
        customToolbarSelect: (selectedRows, displayData, setSelectedRows) => {
            const selectedIds = selectedRows.data.map(
                (row) => parseInt(displayData[row.index].data[0]) // Assuming ID is in the first column
            );

            return (
                <div className={styles["gift_selection"]}>
                    <DeleteIcon
                        style={{ color: "#C35F4F", cursor: "pointer" }}
                        onClick={() =>
                            handleDeleteMultipleCheckedIds(
                                selectedIds,
                                setSelectedRows
                            )
                        }
                    />

                    <AttachEmailIcon
                        style={{ color: "#004F6E", cursor: "pointer" }}
                        onClick={() =>
                            handleLetterSendMultipleCheckedIds(
                                selectedIds,
                                setSelectedRows
                            )
                        }
                    />
                </div>
            );
        },
    };

    // API Calling

    // async function fetchApplicants(){
    //     try{
    //         const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
    //         const apiUrl = `${baseUrl}/licence-applicants/individual/all/`;
    //         const accessToken = TokenService.getAccessToken()
    //         const headers = {
    //             'Authorization' : `Bearer ${accessToken}`
    //         }
    //         console.log('accessToken', accessToken)
    //         const response = await axios.get(apiUrl, {headers})
    //         console.log('RResponse',response)
    //         setLocalApplicantsData(response.data.results)
    //     }catch(error){
    //         console.error('An error occured', error.message)
    //     }
    // }

    async function fetchApplicants() {
        try {
            const response = await axiosInstance.get(
                "/licence-applicants/individual/all/"
            );
            setLocalApplicantsData(response.data.results);
        } catch (error) {
            console.error("An error occured", error.message);
        }
    }

    // Execute the function to fetch user
    useEffect(() => {
        console.log("Use effect called");
        fetchApplicants();
    }, []);

    const muiApplicantListData = localApplicantsData.map(
        (applicant, index) => ({
            serialNumber: index + 1, // Auto-incremented serial number
            id: applicant.id,
            name: applicant.name,
            preferredName: applicant.preferred_name,
            licence: applicant.licence_class,
            status: applicant.status,
            sentCount: applicant.letter_sent_count,
            street: applicant.street,
            suburb: applicant.suburb,
            city: applicant.city,
            postCode: applicant.postal_code,
            date_first_listed_on_website:
                applicant.date_first_listed_on_website,
        })
    );

    /// Removed

    const handleSuccessSnackbarClose = () => {
        setShowSuccessSnackbar(false);
    };

    return (
        <>

<Snackbar
                open={true}
                autoHideDuration={3000} // Adjust the duration as needed
                onClose={handleSuccessSnackbarClose}
            >
                <MuiAlert
                    elevation={6}
                    variant="filled"
                    onClose={handleSuccessSnackbarClose}
                    severity="success"
                >
                    Login successful!
                </MuiAlert>
            </Snackbar>
            <div className={styles["table"]}>
                <div className={styles["main_table"]}>
                    <ThemeProvider theme={getMuiTheme()}>
                        <MUIDataTable
                            data={muiApplicantListData}
                            // data={data.map((item) => [
                            //     item.name,
                            //     item.preferredName,
                            //     item.licence,
                            //     item.status,
                            //     item.street,
                            //     item.suburb,
                            //     item.city,
                            //     item.postCode,
                            //     item.date_first_listed_on_website,
                            //     item.action,
                            // ])}
                            columns={columns}
                            options={options}
                            className={styles["custom_table"]}
                        />
                        {/* <div
                        style={{
                            width: "100%",
                            height: "100%",
                            background: "yellow",
                            textAlign: "center",
                            color: "black",
                        }}
                    >
                        Individual Page
                    </div> */}

                        {detailsModalOpen && (
                            <ApplicantDetailModal
                                selectedRowId={selectedRowId}
                                setDetailsModalOpen={setDetailsModalOpen}
                                // setSelectedRowId={setSelectedRowId}
                            />
                        )}

                         {/* SNACKBAR */}
            

                        {/* {detailsModalOpen && (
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
                                    {selectedRowId !== null && (
                                        <div>
                                            <div
                                                className={
                                                    styles[
                                                        "user_licence_status"
                                                    ]
                                                }
                                            >
                                                <p>
                                                    licence class
                                                </p>
                                                <p>
                                                    pending
                                                </p>
                                            </div>
                                            <h3 className={styles["user_name"]}>
                                                arkan
                                            </h3>
                                            <div
                                                className={
                                                    styles["user_address"]
                                                }
                                            >
                                                <p>
                                                   road 15
                                                </p>
                                                <p>
                                                    nikunja,
                                                    dhaka
                                                </p>
                                            </div>
                                            <div
                                                className={
                                                    styles["user_activity"]
                                                }
                                            >
                                                <p>Activity</p>
                                                <div
                                                    className={
                                                        styles[
                                                            "user_activity_timing"
                                                        ]
                                                    }
                                                >
                                                    <p>Date First Listed on:</p>
                                                    <p>
                                                        first listed date : 1-2-2024
                                                    </p>
                                                </div>

                                                <div
                                                    className={
                                                        styles[
                                                            "user_activity_timing"
                                                        ]
                                                    }
                                                >
                                                    <p>Send 1:</p>
                                                    <p>17-02-2022</p>
                                                </div>

                                                <div
                                                    className={
                                                        styles[
                                                            "user_activity_timing"
                                                        ]
                                                    }
                                                >
                                                    <p>Send 2 :</p>
                                                    <p>19-02-2022</p>
                                                </div>
                                                <div
                                                    className={
                                                        styles[
                                                            "user_activity_timing"
                                                        ]
                                                    }
                                                >
                                                    <p>Send 3:</p>
                                                    <p>17-02-2023</p>
                                                </div>
                                                <div
                                                    className={
                                                        styles[
                                                            "user_activity_timing"
                                                        ]
                                                    }
                                                >
                                                    <p>Send 4:</p>
                                                    <p>17-05-2023</p>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )} */}
                    </ThemeProvider>
                </div>
            </div>

           
        </>
    );
};

export default IsAuth(AllIndividualApplicantsList);
