import {
  setError,
  setIsAdd,
  setIsDelete,
  setIsNavFullShow,
  setIsSearch,
  setIsShow,
  setMessage,
} from "@/store/StoreAction";
import { StoreContext } from "@/store/StoreContext";
// import WfcLogoMd from "@/svg/WfsLogoMd";
import React from "react";
import { FaExclamationCircle, FaIndent } from "react-icons/fa";
import {
  MdOutlineAccountCircle,
  MdOutlineLogout,
  MdOutlineMailOutline,
} from "react-icons/md";
import { Link } from "react-router-dom";
import { checkLocalStorage } from "../helpers/CheckLocalStorage";
import {
  devBaseImgUrl,
  devNavUrl,
  getUserType,
  isDemoMode,
  UrlDeveloper,
} from "../helpers/functions-general";
import ModalSuccess from "./modals/ModalSuccess";
import ScreenSpinner from "./spinners/ScreenSpinner";
import AwhaiLogoMd from "@/svg/AwhaiLogoMd";

const Header = () => {
  const { store, dispatch } = React.useContext(StoreContext);
  const [loading, setLoading] = React.useState(false);
  const [show, setShow] = React.useState(false);
  const isMobileOrTablet = window.matchMedia("(max-width:1027px)").matches;
  const [smallScreen, setSmallScreen] = React.useState(window.innerWidth);
  const ref = React.useRef();
  const link = getUserType();
  let menuRef = React.useRef();

  const name = "cyrene";

  const lastname = "lumabas";

  const nickName = "cl";

  const role = "r_is_developer";

  const email = "cyrenemlumabas@gmail.com";

  const handleClickOutside = (e) => {
    if (!ref.current.contains(e.target)) {
      setTimeout(() => {
        setShow(false);
      }, 100);
    }
  };

  const handleShow = () => {
    setShow(!show);
  };

  const handleShowNavigation = () => {
    dispatch(setIsNavFullShow(!store.isNavFullShow));
  };

  const handleLogout = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1500);
  };

  React.useEffect(() => {
    // INCASE OF ERROR MESSAGE IS IN PAGE THEN REMOVE THEM.
    dispatch(setIsSearch(false));
    dispatch(setIsDelete(false));
    dispatch(setError(false));
    dispatch(setIsAdd(false));
  }, []);

  React.useEffect(() => {
    if (!store.isAdd) dispatch(setError(false));
  }, [!store.isAdd]);

  React.useEffect(() => {
    const handleResize = () => {
      setSmallScreen(window.innerWidth < 1027);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  React.useEffect(() => {
    smallScreen ? dispatch(setIsShow(false)) : dispatch(setIsShow(true));
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [smallScreen]);

  // can be use for disabling scroll when modal is shown
  React.useEffect(() => {
    document.body.style.overflow =
      store.isAdd ||
      store.isArchive ||
      store.isRestore ||
      store.isDelete ||
      (isMobileOrTablet ? store.isShow : "")
        ? "hidden"
        : "unset";
  }, [
    store.isAdd ||
      store.isArchive ||
      store.isRestore ||
      store.isDelete ||
      (isMobileOrTablet ? store.isShow : ""),
  ]);

  console.log("nickName", nickName);

  return (
    <>
      {isDemoMode === 1 && (
        <div className="w-full h-9 sticky z-52 top-0 bg-yellow-100 flex justify-center items-center p-2 uppercase">
          <span className="font-bold flex items-center text-sm">
            <FaExclamationCircle className="h-5 w-5 mr-4 fill-accent" />
            System is currently on demo mode
          </span>
        </div>
      )}

      {(loading || store.isAccountUpdated) && <ScreenSpinner />}

      <div className="print:hidden fixed z-52 bg-white w-full flex justify-between items-center h-16 border-solid border-b border-dark px-2">
        <div className="flex items-center lg:w-full lg:justify-normal relative z-10">
          <div className="group-hover:opacity-20 flex items-center lg:justify-start lg:min-h-11 lg:min-w-[250px] max-h-11 max-w-[170px] m-0.5">
            <button
              onClick={handleShowNavigation}
              className={`py-4 pl-1 pr-4 text-gray-600 bg-white z-50 flex items-center rounded-br-sm focus:outline-0 cursor-pointer duration-200 ease-in`}
              title={store.isNavFullShow ? "Expand" : "Collapse"}
            >
              <FaIndent
                className={`text-sm hover:text-secondary ${
                  !store.isNavFullShow && "rotate-180"
                }`}
              />
            </button>
            <div className="pl-1">
              <AwhaiLogoMd width={40} height={40} textClassName="text-sm" />
            </div>
          </div>
        </div>

        <div className="header__avatar pr-0 lg:pr-1" ref={ref}>
          <div
            className="flex items-center pr-2 px-1 gap-2 xl:py-2 lg:pl-4 group cursor-pointer"
            onClick={handleShow}
          >
            <div
              className={`p-[1px] duration-[50ms] ease-out border-2 border-transparent hover:border-2 hover:border-primary hover:border-opacity-50 rounded-full ${
                show ? "!border-primary" : "!border-opacity-50"
              }`}
            >
              <div className="flex bg-dark rounded-full justify-center items-center min-w-[2rem] min-h-[2rem] max-w-[2rem] max-h-[2rem] text-white pt-0.5">
                <span className="uppercase">{nickName}</span>
              </div>
            </div>
          </div>

          <div
            className={`dropdown ${
              show ? "active" : "inactive"
            } p-2 min-w-[250px] overflow-hidden rounded-md fixed ${
              isDemoMode === 1 ? "top-20" : "top-14"
            } right-4 drop-shadow-sm border border-gray-200 bg-white z-20 transition-all ease-in-out duration-200 transform -translate-x-1 block`}
            ref={menuRef}
          >
            <div className="text-xs p-1">
              <ul className="p-2">
                <li className="mb-0 font-bold  capitalize text-sm">
                  {name} {lastname}
                </li>

                <li className="mb-0 pb-2 capitalize text-xs">{role}</li>

                <li className="pb-2 flex items-center gap-2 text-xs">
                  <MdOutlineMailOutline />
                  {email}
                </li>
                <li className="flex items-center gap-2 hover:text-secondary">
                  <MdOutlineAccountCircle />
                  <Link to={`${link}/account`} className="w-full">
                    Account
                  </Link>
                </li>

                <button
                  onClick={() => handleLogout()}
                  className="hover:text-secondary flex items-center gap-2 pt-2 w-full"
                >
                  <MdOutlineLogout />
                  Logout
                </button>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {store.success && <ModalSuccess />}
    </>
  );
};

export default Header;
