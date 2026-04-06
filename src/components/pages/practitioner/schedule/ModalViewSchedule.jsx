import {
  apiVersion,
  cancelledStatus,
  formatDate,
  getDateNow,
} from "@/components/helpers/functions-general";
import ModalWrapperSide from "@/components/partials/modals/ModalWrapperSide";
import { setError, setIsView } from "@/store/StoreAction";
import { StoreContext } from "@/store/StoreContext";
import React from "react";
import { FaEdit, FaTimesCircle, FaTrash } from "react-icons/fa";
import {
  readCurrentTimeByCurrentDate,
  readScheduleByDate,
} from "../../developer/schedule/functions-schedule";
import { getBookedByScheduleId } from "../../developer/website/appointment/function-appointment";
import useQueryData from "@/components/custom-hooks/useQueryData";

const ModalViewSchedule = ({ dataVal, itemData, handleDelete, handleEdit }) => {
  const { store, dispatch } = React.useContext(StoreContext);
  const [animate, setAnimate] = React.useState("translate-x-full");
  const dateNow = getDateNow();
  const dateNowCode = Number(dateNow.split("-").join(""));

  const handleClose = () => {
    setAnimate("translate-x-full"); // set animation
    setTimeout(() => {
      dispatch(setIsView(false)); // clear the modal
      dispatch(setError(false)); // clear the modal
    }, 200);
  };
  const {
    // isLoading: scheduleIsLoading,
    isFetching: scheduleIsFetching,
    error: scheduleError,
    data: scheduleData,
  } = useQueryData(
    `${apiVersion}/schedule/filter-by-year-month`, // endpoint
    "post", // method
    "schedule/filter-by-year-month", // key
    {
      date: `${itemData?.year}-${itemData?.month}`,
      practitionerid: store.credentials.data.practitioner_aid,
    }, // payload
    {
      date: `${itemData?.year}-${itemData?.month}`,
      practitionerid: store.credentials.data.practitioner_aid,
    }, // id
    true // refetchOnWindowFocus
  );

  const data = readScheduleByDate(scheduleData, itemData);
  React.useEffect(() => {
    setAnimate("");
  }, []);

  return (
    <>
      <ModalWrapperSide
        handleClose={handleClose}
        className={`transition-all ease-in-out transform duration-200 pb-0 max-w-[30rem] ${animate}`}
      >
        <div className="modal-header relative mb-1">
          <h3 className="text-dark text-sm">View Schedule</h3>
          <button
            type="button"
            className="absolute top-0 right-4"
            onClick={handleClose}
          >
            <FaTimesCircle className="text-dark text-lg" />
          </button>
        </div>
        <div className="modal-body">
          <div className="h-full">
            <div className="modal-form-container">
              <div className="modal-container">
                <p className="text-base font-bold">
                  {formatDate(itemData?.originalDate, "--", "dateWithWeekName")}
                </p>
                <div className="relative mb-5">
                  <div className="flex flex-wrap gap-5 pt-2 place-content-center">
                    {data?.length == 0 ? (
                      <p className="block text-center text-gray-300">
                        No schedule.
                      </p>
                    ) : (
                      <>
                        {data?.map((sched, dataKey) => {
                          const dateSched = readCurrentTimeByCurrentDate(
                            sched,
                            itemData
                          );
                          const bookedData = getBookedByScheduleId(sched);
                          return (
                            <div
                              key={dataKey}
                              className={` flex flex-col gap-2 border border-gray-300 rounded-md p-2 w-full sm:w-[200px] ${
                                sched.isOverdueDate == 0 &&
                                dateNowCode <= itemData.originalDateCode &&
                                (Number(sched?.booking_status) ===
                                  cancelledStatus ||
                                  sched?.booking_status === null)
                              } ${
                                sched.isOverdueDate == 0 &&
                                sched?.booking_status !== null &&
                                Number(sched?.booking_status) !==
                                  cancelledStatus &&
                                "text-gray-400"
                              } ${sched.isOverdueDate == 1 && "text-gray-400"}`}
                            >
                              <div className="flex gap-2">
                                <p
                                  className={`${
                                    sched.isOverdueDate == 0 &&
                                    dateNowCode <= itemData.originalDateCode &&
                                    bookedData &&
                                    "text-gray-400"
                                  } mb-0`}
                                >
                                  {dataKey + 1}.
                                </p>
                                <p
                                  className={`font-semibold mb-0 ${
                                    sched.isOverdueDate == 0 &&
                                    dateNowCode <= itemData.originalDateCode &&
                                    bookedData &&
                                    "text-gray-400"
                                  } `}
                                >
                                  {dateSched.practitioner_fullname}
                                </p>
                              </div>
                              <div className="pl-4">
                                <p
                                  className={`${
                                    sched.isOverdueDate == 0 &&
                                    dateNowCode <= itemData.originalDateCode &&
                                    bookedData &&
                                    "text-gray-400"
                                  }  mb-0`}
                                >
                                  {`${dateSched.schedule_services_name}`}
                                </p>
                                <p
                                  className={`${
                                    sched.isOverdueDate == 0 &&
                                    dateNowCode <= itemData.originalDateCode &&
                                    bookedData &&
                                    "text-gray-400"
                                  }  mb-0`}
                                >
                                  {`${dateSched.start_time} - ${dateSched.end_time}`}
                                </p>
                              </div>

                              {sched?.isOverdueDate === 0 &&
                              (Number(sched?.booking_status) ===
                                cancelledStatus ||
                                sched?.booking_status === null) ? (
                                <div className="flex items-center gap-x-5 right-0 z-20 px-2 -mt-1 ">
                                  {dateNowCode <= itemData.originalDateCode && (
                                    <button
                                      type="button"
                                      className="flex items-center border ml-2 py-[4px] px-2 rounded-sm border-gray-200 text-blue-400 leading-none"
                                      onClick={() =>
                                        handleEdit(
                                          {
                                            ...dateSched,
                                            ...bookedData,
                                          },
                                          itemData
                                        )
                                      }
                                    >
                                      <FaEdit className="size-2 mr-1" />
                                      Edit
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    className="flex items-center border py-[4px] px-2 rounded-sm border-gray-200 text-red-400 leading-none"
                                    onClick={() =>
                                      handleDelete(
                                        {
                                          ...dateSched,
                                          ...bookedData,
                                        },
                                        itemData
                                      )
                                    }
                                  >
                                    <FaTrash className="size-2 mr-1" />
                                    Delete
                                  </button>
                                </div>
                              ) : (
                                ""
                              )}
                            </div>
                          );
                        })}
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ModalWrapperSide>
    </>
  );
};

export default ModalViewSchedule;
