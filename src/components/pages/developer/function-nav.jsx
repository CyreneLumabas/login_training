import { setIsAdd, setIsSearch, setIsSettingsOpen } from "@/store/StoreAction";
import { StoreContext } from "@/store/StoreContext";
import React from "react";
import { BsCalendar2CheckFill } from "react-icons/bs";
import { FaCalendarDay, FaCog, FaUser } from "react-icons/fa";

export const getNavList = () => {
  const { store, dispatch } = React.useContext(StoreContext);
  const handleSettingsOpen = () => {
    dispatch(setIsSettingsOpen(!store.isSettingsOpen));
  };
  const onClickNav = () => {
    dispatch(setIsAdd(false));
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
      label: "Settings",
      icon: <FaCog className="size-4 text-stone-500" />,
      menu: "settings",
      path: ``,
      isOpenSubmenu: store.isSettingsOpen,
      on_click: handleSettingsOpen,
      sub_name: "Settings",
      subList: [
        {
          name: "Users",
          path: `settings/users/other`,
          submenu: "users",
        },
        {
          name: "Roles",
          path: `settings/users/roles`,
          submenu: "roles",
        },
      ],
    },
  ];

  return navItems;
};
