import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";

const ModalSentEmailSummary = ({
  queryCount,
  recipientList,
  setIsSuccessSendingEmail,
  setQueryCount,
  queryStatus,
  modalClose = () => {},
}) => {
  let sucessCount = queryCount;
  let totalCount = recipientList;
  let message = queryStatus?.success
    ? "Email successfully sent!"
    : queryStatus?.data.error;

  const handleClose = () => {
    setQueryCount(0);
    setIsSuccessSendingEmail(false);
    modalClose();
  };

  return (
    <div className="backdrop overflow-y-auto overflow-x-hidden fixed top-0 right-0 bottom-0 left-0 z-99 flex justify-center items-center w-full md:inset-0 max-h-full">
      <div className="relative p-4 w-full max-w-[20rem] max-h-full">
        <div className="relative bg-white rounded-lg shadow">
          <div className="max-w-[20rem] h-fit p-5 my-0 mx-auto">
            <div className="flex flex-col items-center gap-7 mt-6 mb-0">
              <div className="inline-flex items-center justify-center flex-shrink-0">
                {queryStatus?.success ? (
                  <FaCheckCircle className="fill-[#22c55e] h-16 w-16" />
                ) : (
                  <FaTimesCircle className="fill-[#dc2626] h-16 w-16" />
                )}
              </div>
              <h3 className="text-sm">{message}</h3>
              <button
                className="inline-block rounded-md w-full px-5 py-2 bg-secondary text-dark font-bold"
                onClick={() => handleClose()}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalSentEmailSummary;
