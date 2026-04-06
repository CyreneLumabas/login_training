import {
  setError,
  setIsNavFullShow,
  setIsSearch,
  setScrollPosition,
  setSuccess,
} from "@/store/StoreAction";
import { StoreContext } from "@/store/StoreContext";
import React, { Fragment } from "react";
import { PiCaretDown } from "react-icons/pi";
import { Link } from "react-router-dom";
import { getNavList } from "./function-nav";
import { getUserType } from "@/components/helpers/functions-general";

const NavigationFullWidth = ({ menu, submenu = null }) => {
  const { store, dispatch } = React.useContext(StoreContext);
  const link = getUserType();
  const isMobileOrTablet = window.matchMedia("(max-width:426px)").matches;
  const isDesktop = window.matchMedia("(max-width:1027px)").matches;
  const scrollRef = React.useRef(null);
  // NOTIFICATION
  const userManualRef = React.useRef(null);
  const workScheduleRef = React.useRef(null);
  const leaveAvailableRef = React.useRef(null);
  const [leaveAvailableHeight, setLeaveAvailableHeight] = React.useState(
    leaveAvailableRef?.current?.offsetTop
  );
  const [workScheduleHeight, setWorkScheduleHeight] = React.useState(
    workScheduleRef?.current?.offsetTop
  );
  const [userManualHeight, setUserManualHeight] = React.useState(
    userManualRef?.current?.offsetTop
  );

  const handleShowNavigation = () => {
    dispatch(setIsSearch(false));
    // isMobileOrTablet
    //   ? setTimeout(() => {
    //       dispatch(setIsNavFullShow(!store.isNavFullShow));
    //     }, 10)
    //   : setTimeout(() => {
    //       dispatch(setIsNavFullShow(true));
    //     }, 10);
    if (isDesktop) {
      setTimeout(() => {
        dispatch(setIsNavFullShow(!store.isNavFullShow));
      }, 10);
    }
  };

  const handleScroll = (e) => {
    // set notification whats new
    setUserManualHeight(userManualRef?.current?.offsetTop - e.target.scrollTop);
    setWorkScheduleHeight(
      workScheduleRef?.current?.offsetTop - e.target.scrollTop
    );
    setLeaveAvailableHeight(
      leaveAvailableRef?.current?.offsetTop - e.target.scrollTop
    );
    dispatch(setScrollPosition(e.target.scrollTop));
  };

  React.useEffect(() => {
    dispatch(setIsSearch(false));
    dispatch(setSuccess(false));
    dispatch(setError(false));
    scrollRef.current?.scrollTo(0, store.scrollPosition);
  }, []);

  React.useEffect(() => {
    if (isMobileOrTablet === false && store.isNavFullShow) {
      dispatch(setIsNavFullShow(true));
    }
  }, [isMobileOrTablet === false && store.isNavFullShow]);

  return (
    <>
      <div className="print:hidden">
        <nav
          className={`${
            store.isNavFullShow ? "-translate-x-56" : "translate-x-0"
          }  ${
            store.isNotifShow ? "mt-[81px] h-[calc(100dvh-80px)]" : "pt-[68px]"
          } duration-200 ease-in fixed z-40 overflow-y-auto w-48 print:hidden py-3 uppercase  h-dvh scrollbar-thin`}
          ref={scrollRef}
          onScroll={(e) => handleScroll(e)}
        >
          <div className="text-sm text-dark flex flex-col justify-between h-full">
            <ul>
              {getNavList().map((item, key) => {
                return item.subList.length == 0 ? (
                  <li
                    key={key}
                    className={`${
                      menu === `${item.menu}`
                        ? "bg-secondary"
                        : "hover:bg-secondary/30"
                    } mb-2 pl-1`}
                    onClick={() => dispatch(setIsSearch(false))}
                  >
                    <Link
                      to={`${link}/${item.path}`}
                      className={
                        "w-full flex items-center px-2! py-1! justify-start tooltip-navigation"
                      }
                      onClick={handleShowNavigation}
                      data-tooltip={`${item.label}`}
                    >
                      <div className="flex items-center ">
                        <span className="mr-2">{item.icon}</span>
                        <span className="text-xs">{item.label}</span>
                      </div>
                    </Link>
                  </li>
                ) : (
                  <Fragment key={key}>
                    <li
                      className={`${
                        menu === item.menu
                          ? "bg-secondary"
                          : "hover:bg-secondary/80"
                      } mb-2 cursor-pointer pl-1`}
                      onClick={item.on_click}
                    >
                      <div
                        className={
                          "w-full flex items-center justify-between px-2! py-1! tooltip-navigation "
                        }
                        data-tooltip="Payroll"
                      >
                        <span className="mr-2">{item.icon}</span>
                        <div className="flex justify-between items-center w-full">
                          <span className="text-xs">{item.label}</span>
                          <PiCaretDown
                            className={`mr-2 ${
                              !item.isOpenSubmenu
                                ? "rotate-0 duration-200"
                                : "rotate-180 duration-200"
                            }`}
                          />
                        </div>
                      </div>
                    </li>
                    {item.isOpenSubmenu && (
                      <ul className="ml-9 mb-2 text-xs capitalize">
                        {item.subList.map((item, key) => {
                          return (
                            <li key={key}>
                              <Link
                                className={`${
                                  submenu === item.submenu
                                    ? "flex items-center justify-start !border-secondary "
                                    : "w-full flex items-center justify-start tooltip-navigation"
                                } py-0.5  w-full h-full px-1 my-0.5 mb-2 hover:!border-secondary duration-150 !border-l-2 border-transparent rounded-r-md`}
                                to={`${link}/${item.path}`}
                                onClick={handleShowNavigation}
                              >
                                <span>{item.name}</span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </Fragment>
                );
              })}
            </ul>
          </div>
        </nav>

        <span
          className={`${
            store.isNavFullShow ? "-translate-x-full" : ""
          } fixed z-30 w-screen h-screen bg-dark/50 ${
            isMobileOrTablet ? " " : "lg:hidden"
          }`}
          onClick={handleShowNavigation}
          onTouchMove={handleShowNavigation}
        ></span>
      </div>
    </>
  );
};

export default NavigationFullWidth;
