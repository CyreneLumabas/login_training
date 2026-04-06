import { isDemoMode } from "@/components/helpers/functions-general";
import Footer from "@/components/partials/Footer";
import Header from "@/components/partials/Header";
import { StoreContext } from "@/store/StoreContext";
import React from "react";
import NavigationFullWidth from "../NavigationFullWidth";
import Navigations from "../Navigations";
import ScheduleList from "./ScheduleList";
import ModalAddSchedule from "./ModalAddSchedule";

const Schedule = () => {
  const { store, dispatch } = React.useContext(StoreContext);
  const [itemEdit, setItemEdit] = React.useState(null);
  const [itemData, setItemData] = React.useState(null);

  return (
    <>
      <Header />
      <Navigations menu="schedule" />
      <NavigationFullWidth menu="schedule" />

      <div
        className={`wrapper overflow-x-hidden ${
          store.isNavFullShow ? " pl-6 " : " sm:pl-[175px] pl-0 "
        } ${isDemoMode === 1 ? "isDemoMode " : ""} ${
          store.isNotifShow ? "pt-24" : "pt-16!"
        } transition-all ease-in duration-200 `}
      >
        <div className="my-2">
          <div className="flex items-center justify-between ">
            <h4 className="text-base ">Schedule</h4>
            <div className="flex gap-1 items-center print:invisible"></div>
          </div>
        </div>

        <div className="relative pt-1 pb-10">
          <ScheduleList
            setItemEdit={setItemEdit}
            itemData={itemData}
            setItemData={setItemData}
          />
        </div>

        <Footer />
      </div>

      {store.isAdd && (
        <ModalAddSchedule itemEdit={itemEdit} itemData={itemData} />
      )}
    </>
  );
};

export default Schedule;
