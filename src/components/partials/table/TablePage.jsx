import {
  apiVersion,
  isEmptyItem,
} from "@/components/helpers/functions-general";
import Loadmore from "@/components/partials/Loadmore";
import NoData from "@/components/partials/NoData";
import ServerError from "@/components/partials/ServerError";
import TableSpinner from "@/components/partials/spinners/TableSpinner";
import TableLoading from "@/components/partials/TableLoading";
import { setIsSearch } from "@/store/StoreAction";
import { StoreContext } from "@/store/StoreContext";
import React from "react";
import { FaList } from "react-icons/fa6";
import FilterStatus from "../filter-search/FilterStatus";
import SearchBar from "../filter-search/SearchBar";
import ModalArchive from "../modals/ModalArchive";
import ModalDelete from "../modals/ModalDelete";
import ModalRestore from "../modals/ModalRestore";
import ModalDeleteAssociated from "../modals/ModalDeleteAssociated";

const TablePage = ({
  children,
  theadList = [],
  search,
  result,
  dataItem,
  searchLabel = "Search here...",
  classname = "",
  validationDeletePath = null,
  statusArray = null,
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
    dispatch(setIsSearch(false));
    result?.setPage(1);
    search.current.value = "";
  };

  return (
    <>
      <div className="mt-3">
        {/* FILTER SEARCH */}
        <div className="flex flex-col md:flex-row justify-between gap-2 mb-5">
          <div className="flex gap-2">
            <FilterStatus
              filterData={result?.filterData}
              setFilterData={result?.setFilterData}
              setIsFilter={result?.setIsFilter}
              setPage={result?.setPage}
              statusArray={statusArray}
            />
            <div className="relative ml-2 flex items-center gap-1 text-sm text-gray-600">
              <FaList />
              <span>
                {result?.loading === "error"
                  ? "0"
                  : result?.isFetching || result?.loading === "pending"
                  ? "loading"
                  : store.isSearch || result?.isFilter
                  ? result?.pages[0]?.count
                  : result?.pages[0]?.total}
              </span>
              {(store.isSearch || result?.isFilter) && (
                <span
                  className="ml-3 underline text-xs  cursor-pointer hover:text-secondary"
                  onClick={(e) => handleClear(e)}
                >
                  Clear
                </span>
              )}
            </div>
          </div>

          <div className="w-full md:max-w-80">
            <SearchBar
              search={search}
              dispatch={dispatch}
              setOnSearch={result?.setOnSearch}
              onSearch={result?.onSearch}
              label={searchLabel}
            />
          </div>
        </div>
      </div>
      {/* TABLE */}
      <div className="relative rounded-md text-center overflow-auto z-0">
        {result?.loading !== "pending" && result?.isFetching && (
          <TableSpinner />
        )}
        {/* TABLE */}

        <div
          className={`${classname} overflow-auto h-[calc(100dvh-220px)]`}
          ref={scrollRef}
          onScroll={(e) => handleScroll(e)}
        >
          <table className="overflow-auto">
            <thead className={`${isTableScroll && "relative"} z-50`}>
              <tr className="sticky top-0 z-30 md:z-10 capitalize">
                <th className="min-w-4 w-4 text-left">#</th>
                {theadList?.map((item, key) => (
                  <th className={`${item.class}`} key={key}>
                    {item.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(result?.loading === "pending" ||
                (result?.loading !== "error" &&
                  result?.pages[0]?.count === 0)) && (
                <tr>
                  <td colSpan="100%" className="p-10">
                    {result?.loading === "pending" ? (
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

          {result?.loading === "success" && (
            <div className="loadmore flex justify-center flex-col items-center pb-10">
              <Loadmore
                fetchNextPage={result?.fetchNextPage}
                isFetchingNextPage={result?.isFetchingNextPage}
                hasNextPage={result?.hasNextPage}
                result={result?.pages[0]}
                setPage={result?.setPage}
                page={result?.page}
                refView={result?.ref}
                store={store}
                isSearchOrFilter={store.isSearch || result?.isFilter}
              />
            </div>
          )}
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

      {store.isDelete && validationDeletePath && (
        <ModalDeleteAssociated
          mysqlApiAssociated={`${apiVersion}/${validationDeletePath}/${dataItem?.id}`}
          mysqlApiAssociatedKey={`${apiVersion}/${validationDeletePath}/${dataItem?.id}`}
          mysqlApiDelete={`${apiVersion}/${result?.path}/${dataItem?.id}`}
          msg={`Are you sure you want to delete`}
          successMsg={"Deleted successfully."}
          item={dataItem}
          queryKey={result?.key}
        />
      )}

      {store.isDelete && !validationDeletePath && (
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

export default TablePage;
