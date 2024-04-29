import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import styles from "./LoginForm.module.css";
import CommonFormButton from "../buttons/CommonFormButton";
import CustomMuiTextField from "../mui/CustomMuiTextField";
import CustomMuiPasswordField from "../mui/CustomMuiPasswordField";
// import CustomMuiPasswordField from '../ui/mui/CustomMuiPasswordField';
import Link from "next/link";
import Alert from "@mui/material/Alert";
import { styled } from "@mui/system";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";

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

export default function LoginForm() {
  const router = useRouter();
  const [showSuccessSnackbar, setShowSuccessSnackbar] = useState(false);

  //   const AUTH_SERVICE_BASE_URL = import.meta.env.VITE_REACT_APP_AUTH_BASE_URL;
  //   const navigate = useNavigate();
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  //   const { success, loading, error, login } = useLogin();
  //   const location = useLocation().state;

  //   useEffect(() => {
  //     if (success) {
  //       setShowSuccessAlert(true);
  //       navigate(location?.from ? location.from : "/menu");
  //     }
  //   }, [success, navigate, location]);

  //   if (loading) {
  //     console.log('loading')
  //   }

  //   if (error) {
  //     console.log("error ---->", error);
  //   }

  const initialValues = {
    username: "",
    password: "",
  };

  const validationSchema = Yup.object().shape({
    username: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    password: Yup.string().required("Password is required"),
  });

  const handleSubmit = (values) => {
    console.log("values", values);
    setLoading(true);
    setTimeout(() => {
      console.log("values", values);
      setShowSuccessSnackbar(true);
      setTimeout(() => {
        router.push("/dashboard/applicants/individual/all");
      }, 3000);
    }, 1000);

    // const url = `${AUTH_SERVICE_BASE_URL}/user/login/`;
    // const organizationId = window.localStorage.getItem('organization')
    // const app="consumer"
    // login(url, values, organizationId,app)
  };

  const handleSuccessSnackbarClose = () => {
    setShowSuccessSnackbar(false);
  };

  return (
    <>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form>
            <div className={styles["form-field"]}>
              <Field
                name="username"
                component={CustomMuiTextField}
                label="E-mail"
              />
              {/* <ErrorMessage name="email" component="div" /> */}
            </div>

            <div className={styles["form-field"]}>
              <Field
                name="password"
                component={CustomMuiPasswordField}
                label="Password"
              />
              {/* <ErrorMessage name="password" component="div" /> */}
            </div>
            {/*<div className={styles['forget-password-text']}>Forget Password</div>*/}
            <div
              //   to="/forget-password"
              className={styles["forget-password-text"]}
              // style={{ color: theme.palette.primary.main }}
            >
              Forgot password?
            </div>
            {/* <button type="submit" disabled={isSubmitting}>
            Submit
          </button> */}

            {showSuccessAlert ? (
              <StyledSuccessAlert
                severity="success"
                className={showSuccessAlert ? "slide-in" : "slide-out"}
              >
                Login successful!
              </StyledSuccessAlert>
            ) : null}

            {error ? (
              <StyledErrorAlert
                severity="error"
                className={error ? "slide-in" : "slide-out"}
              >
                {error}
              </StyledErrorAlert>
            ) : null}

            <CommonFormButton text="SignIn" loading={loading} />
            <div className={styles["text-after-submit"]}>
              Wants to Create an account ?{" "}
              <Link href="/registration">
                {" "}
                <span className={styles["bold-text"]}>Register Now</span>{" "}
              </Link>{" "}
            </div>
          </Form>
        )}
      </Formik>

      {/* SNACKBAR */}
      <Snackbar
        open={showSuccessSnackbar}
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
    </>
  );
}
