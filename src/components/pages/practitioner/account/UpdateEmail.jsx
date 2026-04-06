import { InputText } from "@/components/helpers/FormInputs";
import { isEmptyItem } from "@/components/helpers/functions-general";
import MessageError from "@/components/partials/MessageError";
import ButtonSpinner from "@/components/partials/spinners/ButtonSpinner";
import { StoreContext } from "@/store/StoreContext";
import { Form, Formik } from "formik";
import React from "react";
import * as Yup from "yup";
import ModalConfirmEmailChange from "./ModalConfirmEmailChange";

const UpdateEmail = ({ setIsLoading }) => {
  const { store, dispatch } = React.useContext(StoreContext);
  const [showInformation, setIsShowInformation] = React.useState(true);
  const [emailConfirmation, setIsEmailConfirmation] = React.useState(false);
  const [data, setData] = React.useState(null);

  const userId =
    store.credentials.data.role_code === "r_is_developer"
      ? store.credentials.data.user_system_aid
      : store.credentials.data.user_other_aid;

  const userPractitionerId =
    store.credentials.data.role_code === "r_is_developer"
      ? 0
      : Number(
          isEmptyItem(store?.credentials?.data?.user_other_practitioner_id, 0),
        );

  const userName = "cyrene lumabas";

  const initVal = {
    ...store.credentials.data,
    user_id: userId,
    user_other_practitioner_id: userPractitionerId,
    user_other_role_id: store.credentials.data.role_aid,
    user_other_email_old: store.credentials.data.user_other_email,
  };

  const yupSchema = Yup.object({
    user_other_email: Yup.string().required("Required"),
  });

  return (
    <>
      <Formik
        initialValues={initVal}
        validationSchema={yupSchema}
        onSubmit={async (values, { setSubmitting, resetForm }) => {
          setIsLoading(true);
          setData(values);
          setIsEmailConfirmation(true);
        }}
      >
        {(props) => {
          return (
            <Form>
              <div className="group flex items-center justify-between relative">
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
                  <div className="flex my-1 w-full">
                    <div className="relative w-full">
                      <InputText
                        type="text"
                        name="user_other_email"
                        disabled={emailConfirmation}
                      />
                    </div>

                    <div className="flex md:gap-3 flex-col md:flex-row ml-2">
                      <button
                        className="btn-modal-submit btn-primary w-fit text-xs hover:no-underline"
                        type="submit"
                        disabled={emailConfirmation || !props.dirty}
                      >
                        Save {emailConfirmation && <ButtonSpinner />}
                      </button>
                    </div>
                  </div>
                </div>
                <p className="text-black/50">
                  If you change your email address, you will be automatically
                  logged out of your account. Please check your old email to
                  verify and complete the update process. Kindly note that if
                  the verification is not completed, the email update will not
                  take effect.
                </p>
              </div>
              <div className="mb-5">{store.error && <MessageError />}</div>
            </Form>
          );
        }}
      </Formik>
      {emailConfirmation && (
        <ModalConfirmEmailChange
          initVal={data}
          setEmailConfirmation={setIsEmailConfirmation}
        />
      )}
    </>
  );
};

export default UpdateEmail;
