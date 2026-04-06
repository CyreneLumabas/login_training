import { isDemoMode } from "@/components/helpers/functions-general";
import BreadCrumbs from "@/components/partials/BreadCrumbs";
import Footer from "@/components/partials/Footer";
import Header from "@/components/partials/Header";
import { setIsAdd, setIsSettingsOpen } from "@/store/StoreAction";
import { StoreContext } from "@/store/StoreContext";
import React from "react";
import { FaPlus } from "react-icons/fa";
import NavigationFullWidth from "../../../NavigationFullWidth";
import ModalAddRoles from "./ModalAddRoles";
import RolesList from "./RolesList";
import Navigations from "../../../Navigations";

const Roles = () => {
  const { store, dispatch } = React.useContext(StoreContext);
  const [itemEdit, setItemEdit] = React.useState(null);

  const handleAdd = () => {
    dispatch(setIsAdd(true));
    setItemEdit(null);
  };

  React.useEffect(() => {
    dispatch(setIsSettingsOpen(true));
  }, []);

  return (
    <>
      <Header />
      <Navigations menu="settings" submenu="roles" />
      <NavigationFullWidth menu="settings" submenu="roles" />

      <div
        className={`wrapper overflow-x-hidden ${
          store.isNavFullShow ? " pl-6 " : " sm:pl-[175px] pl-0 "
        } ${isDemoMode === 1 ? "isDemoMode " : ""} ${
          store.isNotifShow ? "pt-24" : "pt-16!"
        } transition-all ease-in duration-200 `}
      >
        <div className="my-2">
          <div className="flex items-center justify-between">
            <h4 className="text-base ">Role</h4>
            <button type="button" className=" btn-flex" onClick={handleAdd}>
              <FaPlus />
              <span>Add</span>
            </button>
          </div>
        </div>

        <div className="relative pt-1 pb-10">
          <RolesList setItemEdit={setItemEdit} />
        </div>

        <Footer />
      </div>

      {store.isAdd && <ModalAddRoles itemEdit={itemEdit} />}
    </>
  );
};

export default Roles;
