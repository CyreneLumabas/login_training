import { getUserType } from "@/components/helpers/functions-general";
import { StoreContext } from "@/store/StoreContext";
import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { getNavList } from "./function-nav";

const Navigations = ({ menu, submenu }) => {
  const { store, dispatch } = React.useContext(StoreContext);
  const link = getUserType();
  const navWrapperRef = useRef(null);
  const hoverTimeout = useRef(null);
  const [hoverText, setHoverText] = React.useState("");
  const [hoverPos, setHoverPos] = React.useState(0);
  const [showHover, setShowHover] = React.useState(false);
  const [hoverItem, setHoverItem] = React.useState(null);
  const [submenuMaxHeight, setSubmenuMaxHeight] = React.useState(300);

  const handleMouseLeave = () => {
    hoverTimeout.current = setTimeout(() => {
      setHoverItem(null);
    }, 200);
  };

  const handleMouseEnter = (e, item) => {
    clearTimeout(hoverTimeout.current);
    setHoverItem(item);
    setHoverText(` ${item.label}`);
    setShowHover(true);

    const rect = e.currentTarget.getBoundingClientRect();
    const navRect = navWrapperRef.current.getBoundingClientRect();

    const top = rect.top - navRect.top;
    const availableSpace = window.innerHeight - rect.top - 20; // subtract for margin

    setHoverPos(top);
    setSubmenuMaxHeight(availableSpace);
  };

  const handleHoverBoxEnter = () => {
    clearTimeout(hoverTimeout.current);
  };

  const handleHoverBoxLeave = () => {
    setHoverItem(null);
  };

  return (
    <>
      <div
        className={`${
          !store.isNavFullShow ? "-translate-x-56" : "!translate-x-0"
        } ${
          store.isNotifShow ? " mt-[83px] " : " mt-[64px] "
        } navigation duration-200 ease-in `}
      >
        <div
          className={`${
            store.isNotifShow
              ? "h-[calc(100dvh-80px)]"
              : "h-[calc(100dvh-40px)]"
          } relative `}
        >
          <div
            ref={navWrapperRef}
            className="h-full bg-primary overflow-y-auto overflow-x-hidden scrollbar-thin"
          >
            <nav className="flex flex-col mx-auto mt-1">
              {getNavList().map((item, index) => {
                const sharedClass = `relative group flex items-center justify-center w-10 h-7 mb-2 mx-auto text-dark ${
                  menu === item.menu
                    ? "bg-secondary "
                    : "hover:bg-secondary/30 hover:bg-secondary/80"
                }`;

                return item.path ? (
                  <Link
                    key={index}
                    to={`${link}/${item.path}`}
                    onMouseEnter={(e) => handleMouseEnter(e, item)}
                    onMouseLeave={handleMouseLeave}
                    onTouchStart={(e) => handleMouseEnter(e, item)}
                    className={sharedClass}
                  >
                    <span className="text-lg text-dark">{item.icon}</span>
                  </Link>
                ) : (
                  <div
                    key={index}
                    onMouseEnter={(e) => handleMouseEnter(e, item)}
                    onMouseLeave={handleMouseLeave}
                    onTouchStart={(e) => handleMouseEnter(e, item)}
                    className={sharedClass}
                  >
                    <span className="text-lg text-dark">{item.icon}</span>
                  </div>
                );
              })}
            </nav>
          </div>

          {hoverItem && !hoverItem.subList?.length && (
            <div
              className={`absolute left-14 transition-all duration-300 my-0.5 whitespace-nowrap bg-secondary text-dark text-xs px-2 py-1 rounded shadow-md z-50 ${
                showHover
                  ? "group-hover:opacity-100"
                  : "opacity-0 pointer-events-none"
              }`}
              style={{ top: hoverPos }}
            >
              {hoverText}
            </div>
          )}

          {/* Submenu */}
          {hoverItem && hoverItem?.subList?.length > 0 && (
            <div
              className={`absolute left-14 z-[99999] transition-all duration-500 ${
                showHover
                  ? "group-hover:opacity-100 pointer-events-auto"
                  : "opacity-0 pointer-events-none"
              }`}
              style={{ top: hoverPos }}
              onMouseEnter={handleHoverBoxEnter}
              onMouseLeave={handleHoverBoxLeave}
            >
              <div className="absolute left-[-15px] top-2 w-0 h-0 border-8 border-transparent border-r-secondary"></div>

              <ul
                className="bg-secondary rounded shadow-lg w-44 py-3 text-xs overflow-y-auto  scrollbar-thin"
                style={{ maxHeight: `${submenuMaxHeight}px` }}
              >
                <li className="px-4 pb-2 text-[11px] text-dark font-bold tracking-wider uppercase">
                  {hoverItem.sub_name}
                </li>
                {hoverItem.subList.map((subItem, subIndex) => (
                  <li key={subIndex} className="">
                    <Link
                      className={`block px-4 hover:bg-primary/30 ${
                        submenu === subItem.submenu
                          ? " text-primary"
                          : " text-dark"
                      }  `}
                      to={`${link}/${subItem.path}`}
                    >
                      <p className="border-l-2 border-transparent py-1">
                        {subItem.name}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Navigations;
