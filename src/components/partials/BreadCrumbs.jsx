import { setIsSearch } from "@/store/StoreAction";
import { StoreContext } from "@/store/StoreContext";
import React from "react";
import { FaArrowLeft } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getUserType } from "../helpers/functions-general";

const BreadCrumbs = ({ param = "" }) => {
  const { store, dispatch } = React.useContext(StoreContext);
  const location = useLocation();
  const navigate = useNavigate();
  const link = getUserType();
  let currentLink = "";

  const handleClick = () => {
    dispatch(setIsSearch(false));
  };

  const handleBack = () => {
    dispatch(setIsSearch(false));
    navigate(-1);
  };

  const crumbs = location.pathname
    .replace(`${link}`, "")
    .split("/")
    .filter((crumb) => crumb !== "")
    .map((crumb, key) => {
      currentLink += `/${crumb}`;
      return (
        <li
          className={`text-dark after:mr-2 after:content-['>'] last:after:hidden last:text-dark last:pointer-events-none ${
            (crumb === "settings" || crumb === "report") &&
            "pointer-events-none"
          } `}
          key={key}
          onClick={handleClick}
        >
          <Link
            to={
              crumb === "settings" || crumb === "report"
                ? ""
                : `${link}${currentLink}${param}`
            }
            className="mr-2 font-medium hover:text-dark capitalize"
          >
            {crumb.replace("-", " ")}
          </Link>
        </li>
      );
    });

  return (
    <>
      <div className="flex items-center gap-5 breadcrumbs my-1">
        <ul className="flex items-center cursor-pointer text-[10px]">
          {crumbs.length === 1 ? "" : crumbs}
        </ul>
      </div>
    </>
  );
};

export default BreadCrumbs;
