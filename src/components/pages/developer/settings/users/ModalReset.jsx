import { queryData } from "@/components/custom-hooks/queryData";
import { handleEscape } from "@/components/helpers/functions-general";
import MessageError from "@/components/partials/MessageError";
import ButtonSpinner from "@/components/partials/spinners/ButtonSpinner";
import { setError, setMessage, setSuccess } from "@/store/StoreAction";
import { StoreContext } from "@/store/StoreContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import React from "react";
import { FaQuestion } from "react-icons/fa";
import ModalSend from "./ModalSend";
import ModalSendingEmailStatus from "./ModalSendingEmailStatus";
import ModalSentEmailSummary from "./ModalSentEmailSummary";

const ModalReset = ({
  setReset,
  mysqlApiReset,
  msg,
  item,
  dataItem,
  queryKey,
  resetForm = () => {},
}) => {
  const { store, dispatch } = React.useContext(StoreContext);
  const queryClient = useQueryClient();
  let count = 0;

  const [recipientList, setRecipientList] = React.useState([]);
  const [queryCount, setQueryCount] = React.useState(0);
  const [confirmSend, setConfirmSend] = React.useState(false);
  const [isSend, setIsSend] = React.useState(false);
  const [isSendingLoading, setIsSendingLoading] = React.useState(false);
  const [isSuccessSendingEmail, setIsSuccessSendingEmail] =
    React.useState(false);
  const [queryStatus, setQueryStatus] = React.useState(null);
  const [payloadData, setPayloadData] = React.useState({
    ...dataItem,
    item,
  });

  const firstName = "cyrene";
  const lastName = "lumabas";
  const email = "cyrenemlumabas@gmail.com";
  const fullName = `${firstName} ${lastName}`;

  const mutation = useMutation({
    mutationFn: (values) => queryData(mysqlApiReset, "put", values),
    onSuccess: (data) => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: [queryKey] });

      if (!data.success) {
        dispatch(setError(true));
        dispatch(setMessage(data.error));
      } else {
        setReset(false);
        dispatch(setSuccess(true));
        dispatch(
          setMessage("Please check your email to continue resetting password."),
        );
      }
    },
  });

  const handleYes = async () => {
    // // show the status of sending email
    setConfirmSend(true);
    // add loading state
    // disabled all input field and button
    setIsSendingLoading(true);
    const queryCreateUser = await queryData(mysqlApiReset, "post", payloadData);
    setIsSendingLoading(false);
    if (queryCreateUser?.success) {
      queryClient.invalidateQueries({
        queryKey: [queryKey],
      });
      // loop through the list of recipient email
      for (let i = 0; i < 1; i++) {
        count++;
        setQueryStatus(queryCreateUser);
        // update the counter state to be passed on Modal Sending Email Status
        setQueryCount(count);
        // if all query are successfull
        // close the Modal Sending Email Status after 1 second,
        // so that user could see the status for 1 second after the successfull query
        // set the loading state to false
        // show the sending email summary
        if (count === 1) {
          setTimeout(() => {
            setConfirmSend(false);
            setIsSendingLoading(false);
            setIsSuccessSendingEmail(true);
            resetForm();
          }, 1000);
        }
      }
    } else {
      dispatch(setError(true));
      dispatch(setMessage(queryCreateUser?.error));
      setConfirmSend(false);
      setIsSendingLoading(false);
      return;
    }
  };

  const handleClose = () => {
    setReset(false);
  };

  handleEscape(() => handleClose());

  // React.useEffect(() => {
  //   if (isSuccessSendingEmail) {
  //     handleClose();
  //   }
  // }, [isSuccessSendingEmail]);

  return (
    <>
      <div className="backdrop overflow-y-auto overflow-x-hidden fixed top-0 right-0 bottom-0 left-0 z-99 flex justify-center items-center w-full md:inset-0 max-h-full animate-fadeIn">
        <div className="p-1 w-[350px] animate-slideUp">
          <div className="bg-white p-6 pt-10 text-center rounded-lg">
            <FaQuestion className="my-2 mx-auto animate-bounce h-11 w-11 text-red-700" />
            <p className="text-sm">{msg}</p>

            <h3 className="text-sm py-2">{fullName}</h3>
            <p className="m-0">{email}</p>

            {store.error && <MessageError />}

            <div className="flex items-center gap-1 pt-8">
              <button
                type="submit"
                className="btn-modal-submit"
                disabled={mutation.isPending}
                onClick={handleYes}
              >
                {mutation.isPending ? <ButtonSpinner /> : "Confirm"}
              </button>
              <button
                type="reset"
                className="btn-modal-cancel"
                disabled={mutation.isPending}
                onClick={handleClose}
                autoFocus
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>

      {confirmSend && (
        <ModalSendingEmailStatus queryCount={queryCount} recipientList={1} />
      )}
      {isSuccessSendingEmail && (
        <ModalSentEmailSummary
          queryCount={queryCount}
          recipientList={1}
          setIsSuccessSendingEmail={setIsSuccessSendingEmail}
          setQueryCount={setQueryCount}
          queryStatus={queryStatus}
          modalClose={setReset}
        />
      )}
    </>
  );
};

export default ModalReset;
