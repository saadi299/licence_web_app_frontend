import React from "react";
import { TextField } from "@mui/material";

const CustomMuiTextField = ({ field, form, style, disabled, ...props }) => {
    const { name } = field;
    const { errors, touched } = form;
    const showError = errors[name] && touched[name];

    const textFieldStyle = {
        "& .MuiOutlinedInput-root": {
            background: "white",
            cursor: disabled ? "not-allowed" : "auto",
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: "black",
            },
        },
        "& .MuiInputLabel-outlined": {
            color: "#1B1C21",
            fontSize: "14px",
            "&.Mui-focused": {
                color: "black",
            },
        },
        "& .MuiFormHelperText-root": {
            marginLeft: 0,
        },
        marginBottom: showError ? "5px" : "15px", // Apply 10px margin bottom when no error
        ...style,
    };

    // const inputProps = {
    //   style: {
    //     height: '30px', // Set the desired height here
    //     padding: '5px', // Adjust the padding as needed
    //   },
    // };

    return (
        <TextField
            {...field}
            {...props}
            fullWidth
            variant="outlined"
            error={showError}
            helperText={showError && errors[name]}
            sx={textFieldStyle}
            disabled={disabled}
            // inputProps={inputProps}
        />
    );
};

export default CustomMuiTextField;
