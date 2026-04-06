import { devNavUrl, isDemoMode } from "@/components/helpers/functions-general";
import Footer from "@/components/partials/Footer";
import Header from "@/components/partials/Header";
import NoData from "@/components/partials/NoData";
import { StoreContext } from "@/store/StoreContext";
import React from "react";
import { Link } from "react-router-dom";
import NavigationFullWidth from "../NavigationFullWidth";
import Navigations from "../Navigations";

const Booking = () => {
  const { store, dispatch } = React.useContext(StoreContext);

  return (
    <>
      <Header />
      <Navigations menu="booking" />
      <NavigationFullWidth menu="booking" />

      <div
        className={`wrapper overflow-x-hidden ${
          store.isNavFullShow ? " pl-6 " : " sm:pl-[175px] pl-0 "
        } ${isDemoMode === 1 ? "isDemoMode " : ""} ${
          store.isNotifShow ? "pt-24" : "pt-16!"
        } transition-all ease-in duration-200 `}
      >
        <div className="my-2">
          <div className="flex items-center justify-between ">
            <h4 className="text-base ">Booking</h4>
          </div>
        </div>

        <div className="relative pt-1 ">
          <NoData />
        </div>

        <Footer />
      </div>
    </>
  );
};

export default Booking;
