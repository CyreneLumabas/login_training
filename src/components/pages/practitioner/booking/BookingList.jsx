import { queryDataInfinite } from "@/components/custom-hooks/queryDataInfinite";
import {
  apiVersion,
  approvedStatus,
  cancelledStatus,
  completedStatus,
  formatDate,
  getUserType,
  ongoingStatus,
  pendingStatus,
  statusBooking,
} from "@/components/helpers/functions-general";
import TablePage from "@/components/partials/table/TablePage";
import { setIsAdd, setIsDelete, setIsStatus } from "@/store/StoreAction";
import { StoreContext } from "@/store/StoreContext";
import { useInfiniteQuery } from "@tanstack/react-query";
import React from "react";
import { FaCheck, FaEdit, FaHistory, FaTimes, FaTrash } from "react-icons/fa";
import { IoMdCheckmarkCircle } from "react-icons/io";
import { useInView } from "react-intersection-observer";
import ModalStatusWithEmail from "../../developer/booking/ModalStatusWithEmail";
import ModalAddBooking from "./ModalAddBooking";

const BookingList = ({}) => {
  const { store, dispatch } = React.useContext(StoreContext);
  const [itemEdit, setItemEdit] = React.useState(null);
  const [isFilter, setIsFilter] = React.useState(false);
  const [id, setId] = React.useState(null);
  const [itemData, setItemData] = React.useState(null);
  const [filterData, setFilterData] = React.useState("all");
  const [page, setPage] = React.useState(1);
  const link = getUserType();
  const practitionerid = store.credentials.data.practitioner_aid;

  // page
  const [dataItem, setData] = React.useState(null);
  const [onSearch, setOnSearch] = React.useState(false);
  const search = React.useRef({ value: "" });
  const { ref, inView } = useInView();
  let counter = 1;

  // use if with loadmore button and search bar
  const {
    data: result,
    error,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    status,
  } = useInfiniteQuery({
    queryKey: ["booking", search.current.value, store.isSearch, filterData],
    queryFn: async ({ pageParam = 1 }) =>
      await queryDataInfinite(
        `${apiVersion}/booking/search-by-practitioner-id`, // search endpoint
        `${apiVersion}/booking/page-by-practitioner-id/${pageParam}`, // list endpoint
        store.isSearch || isFilter, // search boolean, // search boolean
        {
          isFilter,
          is_active: filterData,
          searchValue: search?.current?.value,
          id: practitionerid,
        },
        `post`
      ),
    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.total) {
        return lastPage.page + lastPage.count;
      }
      return;
    },
    refetchOnWindowFocus: true,
  });

  React.useEffect(() => {
    if (inView) {
      setPage((prev) => prev + 1);
      fetchNextPage();
    }
  }, [inView]);

  const handleDelete = (item) => {
    dispatch(setIsDelete(true));
    setData({
      ...item,
      id: item?.booking_aid,
      name: `${item.booking_client_last_name}, ${item.booking_client_first_name}`,
    });
  };
  const handleEdit = (item) => {
    dispatch(setIsAdd(true));
    setItemEdit({ ...item, id: item?.booking_aid });
  };

  let theadList = [
    {
      class: "min-w-[4rem] w-[5rem]",
      name: "Status",
    },
    {
      class: "min-w-[8rem]",
      name: "Services",
    },
    {
      class: "min-w-[10rem] ",
      name: "Name",
    },
    {
      class: "min-w-[14rem] w-[14rem]",
      name: "Start",
    },
    {
      class: "min-w-[14rem] w-[14rem]",
      name: "End",
    },
    {
      class: "min-w-[5rem] w-[8rem]",
      name: "Email",
    },
    {
      class: "min-w-[5rem] w-[5rem]",
      name: "Contact",
    },
    {
      class: "w-[2rem]",
      name: "",
    },
  ];

  const statusArray = [
    {
      code: "",
      name: "All",
    },
    {
      code: pendingStatus,
      name: "Pending",
    },
    {
      code: ongoingStatus,
      name: "Ongoing",
    },
    {
      code: approvedStatus,
      name: "Approved",
    },
    {
      code: completedStatus,
      name: "Completed",
    },
    {
      code: cancelledStatus,
      name: "Cancelled",
    },
  ];

  const handleChangeStatus = (status = "pending", item) => {
    setItemData({ ...item, booking_status: status });
    setId(item.booking_aid);
    dispatch(setIsStatus(true));
  };

  return (
    <>
      {/* TABLE */}
      <TablePage
        theadList={theadList}
        search={search}
        result={{
          ...result,
          loading: status,
          isFetching: isFetching,
          error: error,
          isFilter,
          setIsFilter,
          onSearch,
          setOnSearch,
          filterData,
          setFilterData,
          fetchNextPage,
          isFetchingNextPage,
          hasNextPage,
          setPage,
          page,
          ref,
          key: "booking",
          path: "booking",
        }}
        dataItem={dataItem}
        searchLabel="Search name here..."
        statusArray={statusArray}
      >
        {result?.pages.map((page, key) => (
          <React.Fragment key={key}>
            {page.data.map((item, key) => {
              return (
                <tr className="group relative" key={key}>
                  <td className="text-left">{counter++}.</td>
                  <td className="capitalize">
                    {statusBooking(item.booking_status)}
                  </td>
                  <td>{item.booking_services_name}</td>
                  <td>
                    {item.booking_client_last_name}
                    {", "}
                    {item.booking_client_first_name}
                  </td>
                  <td>
                    <span className="block">
                      {formatDate(
                        item.booking_schedule_start_date,
                        "--",
                        "datetime"
                      )}
                    </span>
                  </td>
                  <td>
                    <span className="block">
                      {formatDate(
                        item.booking_schedule_end_date,
                        "--",
                        "datetime"
                      )}
                    </span>
                  </td>
                  <td>{item.booking_client_email}</td>
                  <td>{item.booking_client_phone}</td>
                  <td className="">
                    <div className="flex items-center right-5 mr-2 gap-3 ">
                      <div className="flex gap-x-4">
                        {Number(item.booking_status) === pendingStatus ? (
                          <>
                            <button
                              type="button"
                              className="btn-action-table tooltip-action-table"
                              data-tooltip="Edit"
                              onClick={() => handleEdit(item)}
                            >
                              <FaEdit />
                            </button>
                            <button
                              type="button"
                              className="btn-action-table tooltip-action-table  "
                              data-tooltip="Approved"
                              onClick={() =>
                                handleChangeStatus(approvedStatus, item)
                              }
                            >
                              <IoMdCheckmarkCircle className="size-3.5" />
                            </button>
                            <button
                              type="button"
                              className="btn-action-table tooltip-action-table  "
                              data-tooltip="Complete"
                              onClick={() =>
                                handleChangeStatus(completedStatus, item)
                              }
                            >
                              <FaCheck className="size-3.5" />
                            </button>
                            <button
                              type="button"
                              className="btn-action-table tooltip-action-table  "
                              data-tooltip="Cancel"
                              onClick={() =>
                                handleChangeStatus(cancelledStatus, item)
                              }
                            >
                              <FaTimes className="size-4" />
                            </button>
                          </>
                        ) : Number(item.booking_status) == completedStatus ? (
                          <>
                            <button
                              type="button"
                              className="btn-action-table tooltip-action-table  "
                              data-tooltip="Restore"
                              onClick={() =>
                                handleChangeStatus(pendingStatus, item)
                              }
                            >
                              <FaHistory className="size-3" />
                            </button>
                            <button
                              type="button"
                              className="btn-action-table tooltip-action-table  "
                              data-tooltip="Cancel"
                              onClick={() =>
                                handleChangeStatus(cancelledStatus, item)
                              }
                            >
                              <FaTimes className="size-4" />
                            </button>
                          </>
                        ) : Number(item.booking_status) == ongoingStatus ? (
                          <>
                            <button
                              type="button"
                              className="btn-action-table tooltip-action-table "
                              data-tooltip="Complete"
                              onClick={() =>
                                handleChangeStatus(completedStatus, item)
                              }
                            >
                              <FaCheck className="size-3.5" />
                            </button>
                            <button
                              type="button"
                              className="btn-action-table tooltip-action-table "
                              data-tooltip="Cancel"
                              onClick={() =>
                                handleChangeStatus(cancelledStatus, item)
                              }
                            >
                              <FaTimes className="size-4" />
                            </button>
                          </>
                        ) : Number(item.booking_status) == approvedStatus ? (
                          <>
                            <button
                              type="button"
                              className="btn-action-table tooltip-action-table "
                              data-tooltip="Restore"
                              onClick={() =>
                                handleChangeStatus(pendingStatus, item)
                              }
                            >
                              <FaHistory className="size-3" />
                            </button>
                            <button
                              type="button"
                              className="btn-action-table tooltip-action-table "
                              data-tooltip="Complete"
                              onClick={() =>
                                handleChangeStatus(completedStatus, item)
                              }
                            >
                              <FaCheck className="size-3.5" />
                            </button>
                            <button
                              type="button"
                              className="btn-action-table tooltip-action-table "
                              data-tooltip="Cancel"
                              onClick={() =>
                                handleChangeStatus(cancelledStatus, item)
                              }
                            >
                              <FaTimes className="size-4" />
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              type="button"
                              className="btn-action-table tooltip-action-table "
                              data-tooltip="Restore"
                              onClick={() =>
                                handleChangeStatus(pendingStatus, item)
                              }
                            >
                              <FaHistory className="size-3" />
                            </button>
                            <button
                              type="button"
                              className="btn-action-table tooltip-action-table "
                              data-tooltip="Delete"
                              onClick={() => handleDelete(item)}
                            >
                              <FaTrash className="size-3" />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              );
            })}
          </React.Fragment>
        ))}
      </TablePage>

      {store.isStatus && (
        <ModalStatusWithEmail
          mysqlApiStatus={`${apiVersion}/booking/status/${id}`}
          msg={
            <>
              Are you sure you want to mark this record as{" "}
              <span className="font-bold capitalize">
                {Number(itemData.booking_status) === 1
                  ? " restored to pending"
                  : statusBooking(itemData.booking_status)}
              </span>
              ?
            </>
          }
          successMsg={`Status successfully updated.`}
          queryKey="booking"
          itemData={itemData}
        />
      )}
      {store.isAdd && <ModalAddBooking itemEdit={itemEdit} />}
    </>
  );
};

export default BookingList;
