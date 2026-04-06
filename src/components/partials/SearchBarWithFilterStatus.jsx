import React from "react";
import { FaSearch } from "react-icons/fa";
import { setError, setIsSearch, setMessage } from "../../store/StoreAction";

const SearchBarWithFilterStatus = ({
  search,
  dispatch,
  store,
  result,
  isFetching,
  setOnSearch,
  onSearch,
  isFilter = false,
}) => {
  const handleChange = (e) => {
    if (e.target.value === "") {
      setOnSearch(!onSearch);
      dispatch(setIsSearch(false));
    }
    if (isFilter === true) {
      dispatch(setIsSearch(true));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let val = search.current.value;

    if (val === " " || val === "") {
      setOnSearch(!onSearch);
      dispatch(setIsSearch(false));
      dispatch(setError(true));
      dispatch(setMessage("Search keyword cannot be space only or blank."));
    } else {
      setOnSearch(!onSearch);
      dispatch(setIsSearch(true));
    }
  };

  return (
    <form
      onSubmit={(e) => {
        handleSubmit(e);
      }}
      className="search-box"
    >
      <div className="relative">
        <span
          type="submit"
          className="absolute left-2 top-2 text-sm h-9 py-[3px] rounded-tr-none rounded-br-none border-l-0 text-gray-400 cursor-default "
        >
          <FaSearch />
        </span>
        <input
          type="search"
          placeholder="Search here..."
          className="text-xs h-9 pl-7"
          ref={search}
          onChange={(e) => handleChange(e)}
        />
      </div>
    </form>
  );
};

export default SearchBarWithFilterStatus;
