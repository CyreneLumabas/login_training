import { setIsSearch } from "@/store/StoreAction";
import { StoreContext } from "@/store/StoreContext";
import React from "react";
import { BsCalendar2CheckFill } from "react-icons/bs";
import { FaCalendarDay } from "react-icons/fa";

export const getNavList = () => {
  const { store, dispatch } = React.useContext(StoreContext);

  const onClickNav = () => {
    dispatch(setIsSearch(false));
  };

  let navItems = [
    {
      label: "Booking",
      icon: <BsCalendar2CheckFill className="size-4 text-stone-500" />,
      menu: "booking",
      path: `booking`,
      isOpenSubmenu: "",
      on_click: onClickNav,
      subList: [],
    },
    {
      label: "Schedule",
      icon: <FaCalendarDay className="size-4 text-stone-500" />,
      menu: "schedule",
      path: `schedule`,
      isOpenSubmenu: "",
      on_click: onClickNav,
      subList: [],
    },
  ];

  return navItems;
};
