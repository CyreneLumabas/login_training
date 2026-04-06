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
import ModalArchive from "../modals/ModalArchive";
import ModalDelete from "../modals/ModalDelete";
import ModalRestore from "../modals/ModalRestore";
import ModalDeleteAssociated from "../modals/ModalDeleteAssociated";

const TableDefaultList = ({
  children,
  theadList = [],
  result,
  dataItem = null,
  classname = "",
  validationDeletePath = null,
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

  return (
    <>
      {/* TABLE */}
      <div className="relative rounded-md text-center overflow-auto z-0">
        {!result?.loading && result?.isFetching && <TableSpinner />}
        {/* TABLE */}
        <div
          className={`${classname} overflow-auto h-[calc(100dvh-200px)]`}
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

export default TableDefaultList;
