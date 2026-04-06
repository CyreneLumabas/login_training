import { InputText } from "@/components/helpers/FormInputs";
import { devNavUrl } from "@/components/helpers/functions-general";
import ButtonSpinner from "@/components/partials/spinners/ButtonSpinner";
import FetchingSpinner from "@/components/partials/spinners/FetchingSpinner";
import { setError } from "@/store/StoreAction";
import { StoreContext } from "@/store/StoreContext";
import AwhaiLogoMd from "@/svg/AwhaiLogoMd";
import { Form, Formik } from "formik";
import React from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import * as Yup from "yup";

const OtherLogin = () => {
  const { store, dispatch } = React.useContext(StoreContext);
  const [passwordShown, setPasswordShown] = React.useState(false);

  const togglePassword = () => {
    setPasswordShown(!passwordShown);
  };

  const initVal = {
    user_other_email: "",
    password: "",
  };

  const yupSchema = Yup.object({
    user_other_email: Yup.string().required("Required").email("Invalid email"),
    password: Yup.string().required("Required"),
  });

  return (
    <>
      <div
        className="flex justify-center items-center"
        style={{ transform: "translateY(clamp(5rem,12vw,8rem))" }}
      >
        <div className="w-96 p-6">
          <div className="flex justify-center items-center flex-col">
            <div className="w-[265px] h-[53px]">
              <AwhaiLogoMd width={60} height={60} />
            </div>
          </div>

          <p className="mt-8 mb-5 text-lg font-bold text-center">LOGIN</p>
          <Formik
            initialValues={initVal}
            validationSchema={yupSchema}
            onSubmit={async (values, { setSubmitting, resetForm }) => {
              // mutate data
              // mutation.mutate(values);
              dispatch(setError(false));
            }}
          >
            {(props) => {
              return (
                <Form className="text-sm">
                  <div className="relative mb-6">
                    <InputText
                      label="Email"
                      type="text"
                      name="user_other_email"
                      required={false}
                    />
                  </div>
                  <div className="relative mb-6">
                    <InputText
                      label="Password"
                      type={passwordShown ? "text" : "password"}
                      name="password"
                      required={false}
                    />
                    {props.values.password && (
                      <span
                        className="text-base absolute bottom-1/2 right-2 translate-y-1/2 cursor-pointer"
                        onClick={togglePassword}
                      >
                        {passwordShown ? (
                          <FaEyeSlash className="fill-gray-400" />
                        ) : (
                          <FaEye className="fill-gray-400" />
                        )}
                      </span>
                    )}
                  </div>

                  {store.error && (
                    <div className="bg-red-50 p-2 rounded-sm mb-3 border-b border-b-red-600">
                      <p className="m-0 text-red-600">
                        Invalid email or password.
                        <br />
                        <br /> In case you forgot your password,
                        <br /> please reset your password by clicking the reset
                        password link below.
                      </p>
                    </div>
                  )}

                  <div className="flex items-center gap-1 pt-3">
                    <button
                      type="submit"
                      disabled={!props.dirty}
                      className="btn-modal-submit relative text-dark"
                    >
                      Login
                    </button>
                  </div>
                </Form>
              );
            }}
          </Formik>
          <p className="text-sm mt-5 mb-1">
            Did you forget your password?{" "}
            <a
              href={`${devNavUrl}/forgot-password`}
              className="w-full text-dark"
            >
              <u> Reset password</u>
            </a>
          </p>
          <br />
          <p className="text-sm">
            Go back to{" "}
            <a
              href={`https://demo.frontlinebusiness.com.ph/aw2025`}
              className="w-full text-dark"
            >
              <u> Home page</u>
            </a>
          </p>
        </div>
      </div>
    </>
  );
};

export default OtherLogin;
