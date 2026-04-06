import ButtonSpinner from "../../../../partials/spinners/ButtonSpinner";

const ModalSendingEmailStatus = ({ queryCount, recipientList }) => {
  let successCount = queryCount;
  let totalCount = recipientList;
  let percentageValue = (successCount / totalCount) * 100;

  // console.log(recipientList);

  return (
    <>
      <div className="backdrop overflow-y-auto overflow-x-hidden fixed top-0 right-0 bottom-0 left-0 z-99 flex justify-center items-center w-full md:inset-0 max-h-full">
        <div className="relative p-4 w-full max-w-[20rem] max-h-full">
          <div className="relative bg-white rounded-lg shadow">
            <div className="max-w-[20rem] h-fit p-5 my-0 mx-auto">
              <div className="flex flex-col items-center gap-7 my-6">
                <div className="flex items-center gap-5">
                  <h3 className="text-sm">Sending, please wait...</h3>
                  <ButtonSpinner color="text-black" />
                </div>
                <div className="w-full bg-gray-200 rounded-sm dark:bg-gray-400 h-5 relative">
                  <div
                    className="bg-green-700 text-xs text-gray-200 font-medium h-full rounded-sm duration-500 ease-linear flex items-center justify-center absolute left-0"
                    style={{ width: `${percentageValue}%` }}
                  >
                    {Math.floor(percentageValue)}%
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ModalSendingEmailStatus;
