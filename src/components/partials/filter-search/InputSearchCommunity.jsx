import { InputText } from "@/components/helpers/FormInputs";
import {
  apiVersion,
  isEmptyItem,
} from "@/components/helpers/functions-general";
import { StoreContext } from "@/store/StoreContext";
import React from "react";
import FetchingSpinner from "../spinners/FetchingSpinner";
import NoData from "../NoData";
import useQueryData from "@/components/custom-hooks/useQueryData";

const InputSearchCommunity = ({
  setItem,
  props,
  loading,
  itemEdit,
  name = "Community",
  required = false,
}) => {
  const { store, dispatch } = React.useContext(StoreContext);
  //
  const [onFocus, setOnFocus] = React.useState(false);
  const [value, setValue] = React.useState(
    itemEdit ? isEmptyItem(itemEdit?.community_name, "") : ""
  );

  const ref = React.useRef();

  const { isFetching: Fetching, data: result } = useQueryData(
    `${apiVersion}/community/search-active`,
    "post",
    "search-community",
    {
      searchValue: value,
    },
    {
      searchValue: value,
    }
  );
  const handleSearch = (e) => {
    e.preventDefault();
    setValue(e.target.value);
    setItem(null);
    setOnFocus(true);
    props.setFieldValue("community_name", "");
    props.setFieldValue("community_aid", "");
  };

  const handleClick = (item) => {
    setValue(item.community_name);
    setItem(item);
    setOnFocus(false);
    props.setFieldValue("community_aid", item.community_aid);
    props.setFieldValue("community_name", item.community_name);
    props.setFieldValue("search_community", item.community_name);
  };

  const handleClickOutsideSearch = (e) => {
    //
    if (
      ref.current !== undefined &&
      ref.current !== null &&
      !ref.current.contains(e.target)
    ) {
      setOnFocus(false);
    }
  };

  React.useEffect(() => {
    document.addEventListener("click", handleClickOutsideSearch);
    return () =>
      document.removeEventListener("click", handleClickOutsideSearch);
  }, []);

  return (
    <>
      <div className="relative mb-6">
        <InputText
          label={name}
          type="search"
          name="search_community"
          className="capitalize"
          onChange={handleSearch}
          value={value}
          required={required}
          onFocus={() => {
            setOnFocus(true);
          }}
          disabled={loading}
          refVal={ref}
        />
        {onFocus && (
          <ul className="absolute z-50 w-full h-48 overflow-y-auto bg-white border border-gray-200 rounded-md  ">
            {Fetching ? (
              <FetchingSpinner />
            ) : result?.count > 0 ? (
              <>
                {result?.data?.map((item, key) => (
                  <button
                    type="button"
                    className={`leading-loose capitalize h-fit pl-3 text-xs pr-3 w-full text-left break-all bg-white hover:bg-dark/5 focus:bg-dark/5  duration-200`}
                    key={key}
                    onClick={() => handleClick(item)}
                  >
                    {item.community_name}
                  </button>
                ))}
              </>
            ) : (
              <>
                <li className=" p-2 w-full text-center bg-white focus:bg-gray-200 border-b border-white">
                  <NoData />
                </li>
              </>
            )}
          </ul>
        )}
      </div>
    </>
  );
};

export default InputSearchCommunity;
