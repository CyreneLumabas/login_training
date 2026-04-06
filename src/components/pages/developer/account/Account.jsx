import { InputText } from "@/components/helpers/FormInputs";
import { isDemoMode } from "@/components/helpers/functions-general";
import BreadCrumbs from "@/components/partials/BreadCrumbs";
import Footer from "@/components/partials/Footer";
import Header from "@/components/partials/Header";
import { setError, setMessage } from "@/store/StoreAction";
import { StoreContext } from "@/store/StoreContext";
import { Form, Formik } from "formik";
import React from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import * as Yup from "yup";
import NavigationFullWidth from "../NavigationFullWidth";
import Navigations from "../Navigations";
import ModalConfirmPasswordChange from "./ModalConfirmPasswordChange";

const Account = () => {
  const { store, dispatch } = React.useContext(StoreContext);
  const [initialValues, setInitialValues] = React.useState(null);
  const [showCurrentPassword, setShowCurrentPassword] = React.useState(false);
  const [showNewPassword, setShowNewPassword] = React.useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);
  const [changePassword, setChangePassword] = React.useState(false);
  const [showInformation, setIsShowInformation] = React.useState(true);
  const [showPassword, setIsShowPassword] = React.useState(true);

  const showInformationTab = () => {
    setIsShowInformation(!showInformation);
  };

  const showPasswordTab = () => {
    setIsShowPassword(!showPassword);
  };

  const userName = "cyrene lumabas";

  const userEmail = "cyrenemlumabas@gmail.com";

  const userId = 0;

  const initVal = {
    user_id: userId,
    current_password: "",
    new_password: "",
    confirm_password: "",
  };

  const yupSchema = Yup.object({
    current_password: Yup.string().required("Required"),
    new_password: Yup.string()
      .required("Required")
      .min(8, "Password must be at least 8 characters.")
      .matches(/[a-z]/, "At least one lowercase letter.")
      .matches(/[A-Z]/, "At least one uppercase letter.")
      .matches("(?=.*[!@#$%^&*-])", "Atleast 1 special character.")
      .matches("(?=.*[0-9])", "Atleast 1 number."),
    confirm_password: Yup.string()
      .required("Required")
      .oneOf([Yup.ref("new_password"), null], "Passwords does not match."),
  });

  const handleShowCurrentPassword = () => {
    setShowCurrentPassword(!showCurrentPassword);
  };
  const handleShowNewPassword = () => {
    setShowNewPassword(!showNewPassword);
  };
  const handleShowConfirmPassword = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };
  const handleChangePassword = (props) => {
    if (
      props.values.current_password !== "" &&
      props.values.new_password !== "" &&
      props.values.confirm_password !== "" &&
      props.values.new_password === props.values.confirm_password
    ) {
      setChangePassword(true);
      setInitialValues(props.values);
      return;
    } else {
      dispatch(setError(true));
      dispatch(setMessage("All fields required."));
      return;
    }
  };

  // React.useEffect(() => {
  //   setIsShowInformation(!showInformation);
  // }, []);

  return (
    <>
      <Header />
      <Navigations menu={``} />
      <NavigationFullWidth menu={``} />

      <div
        className={`wrapper overflow-x-hidden ${
          store.isNavFullShow ? " pl-6 " : " sm:pl-[175px] pl-0 "
        } ${isDemoMode === 1 ? "isDemoMode " : ""} ${
          store.isNotifShow ? "pt-24" : "pt-16!"
        } transition-all ease-in duration-200 `}
      >
        <div className="flex items-start justify-between">
          <div className="flex flex-col justify-center">
            <BreadCrumbs param={location.search} />
            <h4 className="text-base mt-3 mb-2">Account</h4>
          </div>
        </div>

        <div className="relative pt-2 pb-40 max-w-[650px]">
          <div
            className="group flex items-center justify-between relative"
            // onClick={showInformationTab}
          >
            <span className="font-bold pt-2 uppercase">Information</span>
          </div>
          <div
            className={`print:block ${
              !showInformation ? "max-h-0" : "max-h-400"
            } overflow-hidden transition-all duration-300 relative`}
          >
            <div className="flex md:gap-3 flex-col md:flex-row mt-5">
              <p className="font-bold w-[20rem] my-1">Name:</p>
              <p className="my-1 w-full">{userName}</p>
            </div>
            <div className="flex md:gap-3 flex-col md:flex-row mb-5">
              <p className="font-bold w-[20rem] my-1">Email:</p>
              <p className="my-1 w-full">{userEmail}</p>
            </div>
          </div>

          <div
            className="group flex items-center justify-between relative"
            // onClick={showPasswordTab}
          >
            <span className="font-bold pt-2 uppercase">Change Password</span>
          </div>
          <div
            className={`print:block ${
              !showPassword ? "max-h-0" : "max-h-400"
            } overflow-hidden transition-all duration-300 relative`}
          >
            <Formik
              initialValues={initVal}
              validationSchema={yupSchema}
              onSubmit={async (values, { setSubmitting, resetForm }) => {}}
            >
              {(props) => {
                return (
                  <Form>
                    <div className="flex md:items-center md:gap-3 flex-col md:flex-row mt-5">
                      <p className="font-bold w-[20rem] my-3">
                        Current Password:
                      </p>
                      <p className="my-3 w-full relative">
                        <InputText
                          type={showCurrentPassword ? "text" : "password"}
                          name="current_password"
                          className="account__password"
                          placeholder="Current password"
                          required={false}
                        />
                        {props.values.current_password && (
                          <button
                            type="button"
                            className="absolute top-0 text-sm text-gray-400 right-3"
                            onClick={handleShowCurrentPassword}
                          >
                            {showCurrentPassword ? <FaEyeSlash /> : <FaEye />}
                          </button>
                        )}
                      </p>
                    </div>

                    <div className="flex md:items-center md:gap-3 flex-col md:flex-row">
                      <p className="font-bold w-[20rem] my-3">New Password:</p>
                      <p className="my-3 w-full relative">
                        <InputText
                          type={showNewPassword ? "text" : "password"}
                          name="new_password"
                          className="account__password"
                          placeholder="New password"
                          required={false}
                        />

                        {props.values.new_password && (
                          <button
                            type="button"
                            className="absolute top-0 text-sm text-gray-400 right-3"
                            onClick={handleShowNewPassword}
                          >
                            {showNewPassword ? <FaEyeSlash /> : <FaEye />}
                          </button>
                        )}
                      </p>
                    </div>

                    <div className="flex md:items-center md:gap-3 flex-col md:flex-row">
                      <p className="font-bold w-[20rem] my-3">
                        Confirm New Password:
                      </p>
                      <p className="my-3 w-full relative">
                        <InputText
                          type={showConfirmPassword ? "text" : "password"}
                          name="confirm_password"
                          className="account__password"
                          placeholder="Confirm New password"
                          required={false}
                        />
                        {props.values.confirm_password && (
                          <button
                            type="button"
                            className="absolute top-0 text-sm text-gray-400 right-3"
                            onClick={handleShowConfirmPassword}
                          >
                            {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                          </button>
                        )}
                      </p>
                    </div>

                    <div className="flex md:gap-3 flex-col md:flex-row">
                      <p className="font-bold w-[20rem]"></p>
                      <p className="m-0 w-full">
                        <button
                          className="btn-modal-submit btn-primary w-fit text-xs hover:no-underline"
                          type="submit"
                          onClick={() => handleChangePassword(props)}
                          // disabled={
                          //   props.values.current_password === "" ||
                          //   props.values.new_password === "" ||
                          //   props.values.confirm_password === "" ||
                          //   props.values.new_password !==
                          //     props.values.confirm_password
                          // }
                        >
                          Save
                        </button>
                      </p>
                    </div>
                  </Form>
                );
              }}
            </Formik>
          </div>
        </div>
        <Footer />
      </div>

      {changePassword && (
        <ModalConfirmPasswordChange
          initVal={initialValues}
          setChangePassword={setChangePassword}
        />
      )}
    </>
  );
};

export default Account;
