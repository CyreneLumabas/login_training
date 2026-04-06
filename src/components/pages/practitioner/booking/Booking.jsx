import useQueryData from "@/components/custom-hooks/useQueryData";
import {
  apiVersion,
  devNavUrl,
  isDemoMode,
} from "@/components/helpers/functions-general";
import Footer from "@/components/partials/Footer";
import Header from "@/components/partials/Header";
import { setIsAdd } from "@/store/StoreAction";
import { StoreContext } from "@/store/StoreContext";
import React from "react";
import { Link } from "react-router-dom";
import NavigationFullWidth from "../NavigationFullWidth";
import Navigations from "../Navigations";
import BookingList from "./BookingList";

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
            <div className="flex gap-1 items-center print:invisible">
              <Link
                to={`${devNavUrl}/appointment`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-x-2"
              >
                <span className="block leading-normal underline">
                  View Appointments
                </span>
              </Link>
            </div>
          </div>
        </div>

        <div className="relative pt-1 ">
          <BookingList />
        </div>

        <Footer />
      </div>
    </>
  );
};

export default Booking;
