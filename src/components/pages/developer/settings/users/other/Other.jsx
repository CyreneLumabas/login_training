import useQueryData from "@/components/custom-hooks/useQueryData";
import { apiVersion, isDemoMode } from "@/components/helpers/functions-general";
import BreadCrumbs from "@/components/partials/BreadCrumbs";
import Footer from "@/components/partials/Footer";
import Header from "@/components/partials/Header";
import ButtonSpinner from "@/components/partials/spinners/ButtonSpinner";
import { setIsAdd } from "@/store/StoreAction";
import { StoreContext } from "@/store/StoreContext";
import React from "react";
import { FaPlus } from "react-icons/fa";
import NavigationFullWidth from "../../../NavigationFullWidth";
import Navigations from "../../../Navigations";
import ModalAddUserOther from "./ModalAddUserOther";
import OtherList from "./OtherList";

const Other = () => {
  const { store, dispatch } = React.useContext(StoreContext);
  const [itemEdit, setItemEdit] = React.useState(null);

  const {
    isFetching,
    error,
    data: roles,
  } = useQueryData(
    `${apiVersion}/roles`, // endpoint
    "get", // method
    "roles", // key
  );

  const getRoles = roles?.data.filter(
    (item) => item.role_is_active == 1 && item.role_code != "r_is_developer",
  );

  const handleAdd = () => {
    dispatch(setIsAdd(true));
    setItemEdit(null);
  };

  React.useEffect(() => {}, []);

  return (
    <>
      <Header />
      <Navigations menu="settings" submenu="users" />
      <NavigationFullWidth menu="settings" submenu="users" />

      <div
        className={`wrapper overflow-x-hidden ${
          store.isNavFullShow ? " pl-6 " : " sm:pl-[175px] pl-0 "
        } ${isDemoMode === 1 ? "isDemoMode " : ""} ${
          store.isNotifShow ? "pt-24" : "pt-16!"
        } transition-all ease-in duration-200 `}
      >
        <div className="my-2">
          <div className="flex items-center justify-between">
            <h4 className="text-base ">Users</h4>
            <button type="button" className=" btn-flex" onClick={handleAdd}>
              <FaPlus />
              <span>Add</span>
            </button>
          </div>
        </div>

        <div className="relative pt-1 pb-10">
          <OtherList setItemEdit={setItemEdit} />
        </div>

        <Footer />
      </div>

      {store.isAdd && (
        <ModalAddUserOther itemEdit={itemEdit} getRoles={getRoles} />
      )}
    </>
  );
};

export default Other;
