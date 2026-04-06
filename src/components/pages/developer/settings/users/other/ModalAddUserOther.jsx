import { queryData } from "@/components/custom-hooks/queryData";
import { InputText } from "@/components/helpers/FormInputs";
import {
  apiVersion,
  handleEscape,
} from "@/components/helpers/functions-general";
import ModalSendingEmailStatus from "@/components/pages/developer/settings/users/ModalSendingEmailStatus";
import ModalSentEmailSummary from "@/components/pages/developer/settings/users/ModalSentEmailSummary";
import MessageError from "@/components/partials/MessageError";
import ModalWrapperSide from "@/components/partials/modals/ModalWrapperSide";
import ButtonSpinner from "@/components/partials/spinners/ButtonSpinner";
import {
  setError,
  setIsAdd,
  setMessage,
  setSuccess,
} from "@/store/StoreAction";
import { StoreContext } from "@/store/StoreContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Form, Formik } from "formik";
import React from "react";
import { FaTimesCircle } from "react-icons/fa";
import * as Yup from "yup";
import ModalSend from "../ModalSend";

const ModalAddUserOther = ({ itemEdit, getRoles }) => {
  const { store, dispatch } = React.useContext(StoreContext);
  const [emailMessage, setEmailMessage] = React.useState("");
  const [animate, setAnimate] = React.useState("translate-x-full");
  const [recipientList, setRecipientList] = React.useState([]);
  const [queryCount, setQueryCount] = React.useState(0);
  const [confirmSend, setConfirmSend] = React.useState(false);
  const [isSend, setIsSend] = React.useState(false);
  const [isSendingLoading, setIsSendingLoading] = React.useState(false);
  const [isSuccessSendingEmail, setIsSuccessSendingEmail] =
    React.useState(false);
  const [queryStatus, setQueryStatus] = React.useState(null);
  const [payloadData, setPayloadData] = React.useState(false);

  // practitioner
  const [onFocusPractitioner, setOnFocusPractitioner] = React.useState(false);
  const [propertyPractitioner, setPropertyPractitioner] = React.useState(
    itemEdit
      ? `${itemEdit.user_other_lname}, ${itemEdit.user_other_fname}`
      : "",
  ); // to get the data from table when update
  const [donor, setDonor] = React.useState("");
  const [donorId, setDonorId] = React.useState(
    itemEdit ? itemEdit.user_other_practitioner_id : "",
  );

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (values) => queryData(null, "post", values),
    onSuccess: (data) => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["other-user"] });

      // show error box
      if (!data.success) {
        dispatch(setError(true));
        dispatch(setMessage(data.error));
      } else {
        dispatch(setSuccess(true));
        dispatch(
          setMessage(
            `Successfuly ${
              itemEdit
                ? `updated. ${emailMessage} ${
                    store.credentials.data.user_other_email ===
                    itemEdit.user_other_email
                      ? "You will be automatically logged out."
                      : ""
                  }`
                : "added, please check your email for verification."
            }`,
          ),
        );
        dispatch(setIsAdd(false));
      }
    },
  });

  const initVal = {};

  const yupSchema = Yup.object({});

  const handleClose = () => {
    if (mutation.isPending) return;
    setAnimate("translate-x-full"); // set animation
    setTimeout(() => {
      dispatch(setIsAdd(false)); // clear the modal
    }, 200);
  };

  handleEscape(() => handleClose());

  React.useEffect(() => {
    setAnimate("");
  }, []);
  console.log("itemEdit", itemEdit);
  return (
    <>
      <ModalWrapperSide
        handleClose={handleClose}
        className={`transition-all ease-in-out transform duration-200 ${animate}`}
      >
        <div className="modal-header relative mb-4">
          <h3 className="text-dark text-sm">
            {itemEdit ? "Update" : "Add"} Other
          </h3>
          <button
            type="button"
            className="absolute top-0 right-4"
            onClick={handleClose}
            disabled={mutation.isPending}
          >
            <FaTimesCircle className="text-dark text-lg" />
          </button>
        </div>
        <div className="modal-body">
          <Formik
            initialValues={initVal}
            validationSchema={yupSchema}
            onSubmit={async (values, { setSubmitting, resetForm }) => {
              dispatch(setError(false));
              mutation.mutate({
                ...values,
              });
            }}
          >
            {(props) => {
              return (
                <Form className="h-full">
                  <div className="modal-form-container">
                    <div className="modal-container">
                      <div className="relative mb-6">
                        <InputText
                          label="First name"
                          type="text"
                          name="user_other_fname"
                          disabled={mutation.isPending}
                        />
                      </div>
                      <div className="relative mb-6">
                        <InputText
                          label="Last name"
                          name="user_other_lname"
                          type="text"
                          disabled={mutation.isPending}
                        />
                      </div>
                      <div className="relative mb-6">
                        <InputText
                          label="Email address"
                          type="text"
                          name="user_other_email"
                          disabled={mutation.isPending}
                        />
                      </div>

                      {store.error && <MessageError />}
                    </div>

                    <div className="modal-action">
                      <button
                        type="submit"
                        disabled={mutation.isPending || !props.dirty}
                        className="btn-modal-submit relative"
                      >
                        {mutation.isPending ? (
                          <ButtonSpinner />
                        ) : itemEdit ? (
                          "Save"
                        ) : (
                          "Add"
                        )}
                      </button>
                      <button
                        type="reset"
                        className="btn-modal-cancel"
                        onClick={handleClose}
                        disabled={mutation.isPending}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>

                  {isSend && (
                    <ModalSend
                      endpoint={`${apiVersion}/other-user`}
                      queryKey="other-user"
                      payloadData={payloadData}
                      recipientList={recipientList}
                      setIsSend={setIsSend}
                      setConfirmSend={setConfirmSend}
                      setQueryCount={setQueryCount}
                      setIsSendingLoading={setIsSendingLoading}
                      isSendingLoading={isSendingLoading}
                      setIsSuccessSendingEmail={setIsSuccessSendingEmail}
                      resetForm={props.resetForm}
                      setQueryStatus={setQueryStatus}
                    />
                  )}
                  {confirmSend && (
                    <ModalSendingEmailStatus
                      queryCount={queryCount}
                      recipientList={1}
                    />
                  )}
                  {isSuccessSendingEmail && (
                    <ModalSentEmailSummary
                      queryCount={queryCount}
                      recipientList={1}
                      setIsSuccessSendingEmail={setIsSuccessSendingEmail}
                      setQueryCount={setQueryCount}
                      queryStatus={queryStatus}
                    />
                  )}
                </Form>
              );
            }}
          </Formik>
        </div>
      </ModalWrapperSide>
    </>
  );
};

export default ModalAddUserOther;
