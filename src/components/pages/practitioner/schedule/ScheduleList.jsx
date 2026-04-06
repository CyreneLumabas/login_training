import useQueryData from "@/components/custom-hooks/useQueryData";
import {
  apiVersion,
  cancelledStatus,
  getArrayTotalDaysInMonthAndYear,
  getArrayTotalDaysInMonthAndYearPerWeek,
  getDateNow,
  isBookingNullAndCancelled,
} from "@/components/helpers/functions-general";
import ModalDeleteAssociatedWarning from "@/components/partials/modals/ModalDeleteAssociatedWarning";
import TableLoading from "@/components/partials/TableLoading";
import { setIsAdd, setIsDelete, setIsView } from "@/store/StoreAction";
import { StoreContext } from "@/store/StoreContext";
import React from "react";
import { FaEdit, FaPlus, FaTrash } from "react-icons/fa";
import AppointmentLegend from "../../developer/schedule/AppointmentLegend";
import {
  readCurrentTimeByCurrentDate,
  readScheduleByDate,
  weekNameArray,
} from "../../developer/schedule/functions-schedule";
import { getBookedByScheduleId } from "../../developer/website/appointment/function-appointment";
import ModalViewSchedule from "./ModalViewSchedule";

const ScheduleList = ({ setItemEdit, itemData, setItemData }) => {
  const { store, dispatch } = React.useContext(StoreContext);
  const practitionerid = store.credentials.data.practitioner_aid;
  const currentServerYearMonth = store.credentials.data.server_year_month;
  const currentServerDate = store.credentials.data.server_date;
  const [viewMoreData, setViewMoreData] = React.useState(null);
  const [id, setId] = React.useState(null);
  const [associateId, setAssociateId] = React.useState(null);
  const [yearMonth, setYearMonth] = React.useState(currentServerYearMonth);
  const calendar = getArrayTotalDaysInMonthAndYear(yearMonth);
  const perWeek = getArrayTotalDaysInMonthAndYearPerWeek(calendar);
  const dateNow = getDateNow();
  const dateNowCode = Number(dateNow.split("-").join(""));

  const {
    // isLoading: scheduleIsLoading,
    isFetching: scheduleIsFetching,
    error: scheduleError,
    data: scheduleData,
  } = useQueryData(
    `${apiVersion}/schedule/filter-by-year-month`, // endpoint
    "post", // method
    "schedule/filter-by-year-month", // key
    { date: yearMonth, practitionerid }, // payload
    { date: yearMonth, practitionerid }, // id
    true // refetchOnWindowFocus
  );

  const {
    // isLoading: bookingIsLoading,
    isFetching: bookingIsFetching,
    error: bookingError,
    data: bookingData,
  } = useQueryData(
    `${apiVersion}/booking/filter-by-year-month`, // endpoint
    "post", // method
    "booking/filter-by-year-month", // key
    { date: yearMonth, practitionerid }, // payload
    { date: yearMonth, practitionerid }, // id
    true // refetchOnWindowFocus
  );

  const handleAdd = (dataDate) => {
    dispatch(setIsAdd(true));
    setItemData(dataDate);
    setItemEdit(null);
  };

  const handleEdit = (item, dataDate) => {
    dispatch(setIsAdd(true));
    setItemData(dataDate);
    setItemEdit(item);
  };

  const handleDelete = (item, dataDate) => {
    dispatch(setIsDelete(true));
    setItemData(dataDate);
    setId(item.schedule_aid);
    setAssociateId(item.booking_schedule_id ?? 0);
  };

  const handleViewMore = (data, dataDate) => {
    dispatch(setIsView(true));
    setViewMoreData(data);
    setItemData(dataDate);
  };

  return (
    <>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mt-4">
        <div className="relative ">
          <label htmlFor="year_month">Month</label>
          <input
            type="month"
            value={yearMonth}
            className="max-w-40"
            onChange={(e) => setYearMonth(e.target.value)}
          />
        </div>
        <div>
          <AppointmentLegend />
        </div>
      </div>
      <div className="relative mt-4 rounded-md overflow-auto">
        <table>
          <thead>
            <tr className="sticky top-0 z-5">
              {weekNameArray.map((item, key) => {
                return (
                  <th key={key} className="min-w-44">
                    {item}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {perWeek?.map((week, weekKey) => {
              return (
                <tr key={weekKey} className="even:bg-gray-50 text-[11px]">
                  {week.map((item, key) => {
                    if (item.day == 0) {
                      return (
                        <td
                          className="h-60 first:border-l border-r border-gray-300"
                          key={key}
                        ></td>
                      );
                    }
                    const data = readScheduleByDate(scheduleData, item);
                    const itemDateCode = Number(item.originalDateCode);
                    return (
                      <td
                        className="h-60 p-0 first:border-l border-r border-gray-300"
                        key={key}
                      >
                        {scheduleIsFetching ? (
                          <TableLoading cols={1} count={5} />
                        ) : scheduleError ? (
                          <span className="block text-center">
                            Server Error
                          </span>
                        ) : (
                          <>
                            <div className="flex flex-col h-full px-3 py-2.5">
                              <div className="flex items-center justify-between">
                                <div className="relative z-1">
                                  <h4
                                    className={`${
                                      dateNow == item.originalDate &&
                                      "after:content-[''] after:bg-secondary after:absolute after:-top-[3px] after:-left-1 after:p-1 after:z-1 after:w-5 after:h-5 after:rounded-full"
                                    }`}
                                  >
                                    <span className="relative z-2">
                                      {item.day}
                                    </span>
                                  </h4>
                                </div>
                                {dateNowCode <= itemDateCode && (
                                  <div className="flex items-center gap-4 text-[11px]">
                                    <button
                                      type="button"
                                      className="btn-primary btn-flex hover:text-accent"
                                      onClick={() => handleAdd(item)}
                                    >
                                      <FaPlus className="size-2.5" />
                                      <span>Add</span>
                                    </button>
                                  </div>
                                )}
                              </div>
                              <div className="flex flex-col justify-between h-full">
                                <div className="pt-2">
                                  {data?.length == 0 ? (
                                    <span className="block text-center text-gray-300">
                                      No schedule.
                                    </span>
                                  ) : (
                                    data?.map((sched, dataKey) => {
                                      if (dataKey > 9) return;
                                      const dateSched =
                                        readCurrentTimeByCurrentDate(
                                          sched,
                                          item
                                        );
                                      const bookedData = getBookedByScheduleId(
                                        scheduleData,
                                        sched
                                      );
                                      return (
                                        <div
                                          key={dataKey}
                                          className={`relative flex gap-x-2 group ${
                                            sched.isOverdueDate == 0 &&
                                            dateNowCode <= itemDateCode &&
                                            !bookedData &&
                                            !isBookingNullAndCancelled(
                                              sched?.booking_status
                                            ) &&
                                            "cursor-pointer hover:underline"
                                          } ${
                                            sched.isOverdueDate == 0 &&
                                            isBookingNullAndCancelled(
                                              sched?.booking_status
                                            ) &&
                                            "text-gray-400"
                                          } ${
                                            sched.isOverdueDate == 1 &&
                                            "text-gray-400"
                                          } `}
                                        >
                                          <div
                                            className={`${
                                              sched.isOverdueDate == 0 &&
                                              dateNowCode <= itemDateCode &&
                                              bookedData &&
                                              "text-gray-400"
                                            } tooltip-action-table`}
                                            data-tooltip={`${
                                              sched.isOverdueDate == 0 &&
                                              dateNowCode <= itemDateCode &&
                                              !bookedData &&
                                              !isBookingNullAndCancelled(
                                                sched?.booking_status
                                              )
                                                ? "Available"
                                                : "Unavailable"
                                            }`}
                                            onClick={() =>
                                              `${
                                                sched.isOverdueDate == 0 &&
                                                dateNowCode <= itemDateCode &&
                                                !bookedData &&
                                                !isBookingNullAndCancelled(
                                                  sched?.booking_status
                                                )
                                                  ? handleEdit(
                                                      {
                                                        ...dateSched,
                                                        ...bookedData,
                                                      },
                                                      item
                                                    )
                                                  : ""
                                              }`
                                            }
                                          >
                                            <span className="inline-block mr-2">
                                              {dataKey + 1}.
                                            </span>

                                            {`${dateSched.start_time} - ${dateSched.end_time}`}
                                            {" - "}
                                            {
                                              dateSched.schedule_practitioner_first_name
                                            }
                                          </div>
                                          {sched.isOverdueDate == 0 &&
                                          dateNowCode <= itemDateCode &&
                                          !bookedData &&
                                          !isBookingNullAndCancelled(
                                            sched?.booking_status
                                          ) ? (
                                            <div className="hidden group-hover:flex items-center gap-x-2 absolute right-0 z-20 px-2 -mt-1 bg-gray-50 ">
                                              {dateNowCode <= itemDateCode && (
                                                <button
                                                  type="button"
                                                  className="tooltip-action-table hover:bg-gray-200"
                                                  data-tooltip="Edit"
                                                  onClick={() =>
                                                    handleEdit(
                                                      {
                                                        ...dateSched,
                                                        ...bookedData,
                                                      },
                                                      item
                                                    )
                                                  }
                                                >
                                                  <FaEdit className="size-3" />
                                                </button>
                                              )}
                                              <button
                                                type="button"
                                                className="tooltip-action-table hover:bg-gray-200"
                                                data-tooltip="Delete"
                                                onClick={() =>
                                                  handleDelete(
                                                    {
                                                      ...dateSched,
                                                      ...bookedData,
                                                    },
                                                    item
                                                  )
                                                }
                                              >
                                                <FaTrash className="size-3" />
                                              </button>
                                            </div>
                                          ) : (
                                            ""
                                          )}
                                        </div>
                                      );
                                    })
                                  )}
                                </div>
                                {data?.length > 10 && (
                                  <button
                                    className="block w-full text-center mt-4 underline hover:text-accent"
                                    type="button"
                                    onClick={() => handleViewMore(data, item)}
                                  >
                                    View more
                                  </button>
                                )}
                              </div>
                            </div>
                          </>
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {store.isDelete && (
        <ModalDeleteAssociatedWarning
          mysqlApiAssociated={`${apiVersion}/schedule/read-associate-by-id/${associateId}`}
          mysqlApiAssociatedKey={`${apiVersion}/schedule/read-associate-by-id/${associateId}`}
          mysqlApiDelete={`${apiVersion}/schedule/${id}`}
          msg={`Are you sure you want to delete?`}
          successMsg={"Deleted successfully."}
          item={itemData}
          queryKey={`schedule/filter-by-year-month`}
        />
      )}
      {store.isView && (
        <ModalViewSchedule
          data={viewMoreData}
          itemData={itemData}
          handleDelete={handleDelete}
          handleEdit={handleEdit}
        />
      )}
    </>
  );
};

export default ScheduleList;
