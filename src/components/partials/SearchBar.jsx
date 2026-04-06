import { setError, setIsSearch, setMessage } from "@/store/StoreAction";
import { FaSearch } from "react-icons/fa";

const SearchBar = ({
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
      <div className="pb-2 flex items-center">
        <input
          type="search"
          placeholder="Search here..."
          className="rounded-tr-none rounded-br-none border-r-0 text-xs py-[0px] h-[35px]"
          ref={search}
          onChange={(e) => handleChange(e)}
        />
        <button
          type="submit"
          className="btn-action-table text-base h-[35px] py-1 px-2 rounded-tl-none rounded-bl-none border-l-0 bg-primary text-white border-primary rounded-lg hover:bg-primary"
        >
          <FaSearch />
        </button>
      </div>
      {store.isSearch && (
        <p>Result: {isFetching ? "Searching..." : result?.[0].count}</p>
      )}
    </form>
  );
};

export default SearchBar;
