import { queryDataInfinite } from "@/components/custom-hooks/queryDataInfinite";
import NoData from "@/components/partials/NoData";
import ServerError from "@/components/partials/ServerError";
import TableSpinner from "@/components/partials/spinners/TableSpinner";
import Status from "@/components/partials/Status";
import TableLoading from "@/components/partials/TableLoading";
import { StoreContext } from "@/store/StoreContext";
import { useInfiniteQuery } from "@tanstack/react-query";
import React from "react";
import { FaArchive, FaEdit, FaHistory, FaTrash } from "react-icons/fa";

const RolesList = ({ setItemEdit }) => {
  const { store, dispatch } = React.useContext(StoreContext);
  const [dataItem, setData] = React.useState(null);
  let counter = 1;

  const {
    data: result,
    error,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isLoading,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["other", search.current.value, store.isSearch],
    queryFn: async ({ pageParam = 1 }) =>
      await queryDataInfinite(
        null, // search endpoint
        `${apiVersion}/roles/page/${pageParam}`, // list endpoint
        store.isSearch, // search boolean
        { searchValue: search.current.value, id: "" }, // search value
      ),
    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.total) {
        return lastPage.page + lastPage.count;
      }
      return;
    },
    refetchOnWindowFocus: true, //automatically refetch data when the you are on the page and you switch to another tab or window and then switch back to the page, it will refetch the data. This is useful when you want to make sure that the data is always up to date when you are on the page.
  });

  let theadList = [
    {
      class: "min-w-[4rem] w-[5rem]",
      name: "Status",
    },
    {
      class: "min-w-[10rem] ",
      name: "Name",
    },
    {
      class: "min-w-[10rem] w-[10rem] ",
      name: "Description",
    },
    {
      class: "text-center min-w-[5rem] w-[5rem]",
      name: "action",
    },
  ];
  return (
    <>
      {/* TABLE */}

      <div className="relative rounded-md text-center overflow-auto z-0">
        <TableSpinner />

        <div className={`overflow-auto h-[calc(100dvh-220px)]`}>
          <table className="overflow-auto">
            <thead className={`z-50`}>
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
              <tr>
                <td colSpan="100%" className="p-10">
                  <TableLoading count={20} cols={3} />
                  <NoData />
                </td>
              </tr>

              <tr>
                <td colSpan="100%" className="p-10">
                  <ServerError />
                </td>
              </tr>
              <tr className="group relative">
                <td className="">1.</td>
                <td className="sm:hidden text-center pl-3">
                  <span className="bg-green-700 h-3 w-3 rounded-full block"></span>
                </td>
                <td className="hidden sm:table-cell">
                  <Status text="active" />
                </td>

                <td className="capitalize"> role_name </td>
                <td title="role_description">role_description</td>
                <td
                  colSpan={"100%"}
                  className="opacity-100 group-hover:opacity-100 sticky -right-3 bg-white group-hover:bg-gray-100! z-10"
                >
                  <div className="flex items-center justify-end gap-3">
                    <div className="absolute! right-5 flex gap-x-2 items-center h-full ">
                      <button
                        type="button"
                        className="btn-action-table tooltip-action-table"
                        data-tooltip="Edit"
                      >
                        <FaEdit className="h3 w-3" />
                      </button>

                      <button
                        type="button"
                        className="btn-action-table tooltip-action-table"
                        data-tooltip="Archive"
                      >
                        <FaArchive className="h3 w-3" />
                      </button>
                      <button
                        type="button"
                        className="btn-action-table tooltip-action-table"
                        data-tooltip="Restore"
                      >
                        <FaHistory className="h3 w-3" />
                      </button>

                      <button
                        type="button"
                        className="btn-action-table tooltip-action-table"
                        data-tooltip="Delete"
                      >
                        <FaTrash className="h3 w-3" />
                      </button>
                    </div>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>

          {/* <div className="loadmore flex justify-center flex-col items-center pb-10">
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
            </div>  */}
        </div>
      </div>
    </>
  );
};

export default RolesList;
