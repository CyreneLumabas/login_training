import {
  apiVersion,
  isEmptyItem,
} from "@/components/helpers/functions-general";
import NoData from "@/components/partials/NoData";
import ServerError from "@/components/partials/ServerError";
import TableSpinner from "@/components/partials/spinners/TableSpinner";
import TableLoading from "@/components/partials/TableLoading";
import { StoreContext } from "@/store/StoreContext";
import React from "react";
import { FaList } from "react-icons/fa6";
import FilterStatus from "../filter-search/FilterStatus";
import ModalArchive from "../modals/ModalArchive";
import ModalDelete from "../modals/ModalDelete";
import ModalRestore from "../modals/ModalRestore";

const TableList = ({
  children,
  theadList = [],
  result,
  dataItem,
  classname = "",
}) => {
  const { store, dispatch } = React.useContext(StoreContext);
  const [isTableScroll, setIsTableScroll] = React.useState(false);
  const scrollRef = React.useRef(null);

  const handleScroll = (e) => {
    if (e.target.scrollTop === 0) {
      setIsTableScroll(false);
    }
    if (e.target.scrollTop > 0) {
      setIsTableScroll(true);
    }
  };

  const handleClear = (e) => {
    result?.setFilterData("all");
    result?.setIsFilter(false);
  };

  return (
    <>
      <div className="mt-3">
        {/* FILTER SEARCH */}
        <div className="flex gap-2 mb-5">
          <FilterStatus
            filterData={result?.filterData}
            setFilterData={result?.setFilterData}
            setIsFilter={result?.setIsFilter}
            setPage={result?.setPage}
          />
          <div className="relative ml-2 flex items-center gap-1 text-sm text-gray-600">
            <FaList />
            <span>
              {result?.loading === "error"
                ? "0"
                : result?.isFetching || result?.loading
                ? "loading"
                : result?.count}
            </span>
            {(store.isSearch || result?.isFilter) && (
              <span
                className="ml-3 underline text-xs  cursor-pointer hover:text-primary"
                onClick={(e) => handleClear(e)}
              >
                Clear
              </span>
            )}
          </div>
        </div>
      </div>
      {/* TABLE */}
      <div className="relative z-0 overflow-auto text-center rounded-md ">
        {!result?.loading && result?.isFetching && <TableSpinner />}
        {/* TABLE */}
        <div
          className={`${classname} overflow-auto h-[calc(100dvh-270px)]`}
          ref={scrollRef}
          onScroll={(e) => handleScroll(e)}
        >
          <table className="overflow-auto">
            <thead className={`${isTableScroll && "relative"} z-50`}>
              <tr className="sticky top-0 z-10 capitalize">
                <th className="min-w-[2rem] w-[2rem] text-center">#</th>
                {theadList?.map((item, key) => (
                  <th className={`${item.class} `} key={key}>
                    {item.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(result?.loading ||
                (result?.loading !== "error" && result?.count === 0)) && (
                <tr>
                  <td colSpan="100%" className="p-10">
                    {result?.loading ? (
                      <TableLoading count={20} cols={3} />
                    ) : (
                      <NoData />
                    )}
                  </td>
                </tr>
              )}

              {result?.error && (
                <tr>
                  <td colSpan="100%" className="p-10">
                    <ServerError />
                  </td>
                </tr>
              )}

              {children}
            </tbody>
          </table>
        </div>
      </div>

      {store.isArchive && (
        <ModalArchive
          mysqlApiArchive={`${apiVersion}/${result?.path}/active/${dataItem?.id}`}
          msg={`Are you sure you want to ${
            isEmptyItem(dataItem?.isSuspend, "0") === "1"
              ? " suspend "
              : " archived "
          } `}
          successMsg={`${
            isEmptyItem(dataItem?.isSuspend, "0") === "1"
              ? "Suspend "
              : "Archived "
          } successfully.`}
          item={dataItem}
          queryKey={result?.key}
        />
      )}

      {store.isRestore && (
        <ModalRestore
          mysqlApiRestore={`${apiVersion}/${result?.path}/active/${dataItem?.id}`}
          msg={`Are you sure you want to restore`}
          successMsg={"Restored successfully."}
          item={dataItem}
          queryKey={result?.key}
        />
      )}

      {store.isDelete && (
        <ModalDelete
          mysqlApiDelete={`${apiVersion}/${result?.path}/${dataItem?.id}`}
          msg={`Are you sure you want to delete`}
          successMsg={"Deleted successfully."}
          item={dataItem}
          queryKey={result?.key}
        />
      )}
    </>
  );
};

export default TableList;
