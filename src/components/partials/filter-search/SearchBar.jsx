import { setIsSearch } from "@/store/StoreAction";
import { FaSearch } from "react-icons/fa";

const SearchBar = ({ search, dispatch, setOnSearch, onSearch, label }) => {
  const handleChange = (e) => {
    if (e.target.value === "") {
      setOnSearch(!onSearch);
      dispatch(setIsSearch(false));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let val = search.current.value;

    if (val === " " || val === "") {
      setOnSearch(!onSearch);
      dispatch(setIsSearch(false));
      return;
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
        <div
          type="submit"
          className="absolute left-2 top-[9.3px] text-[14px] h-[30px] rounded-tr-none rounded-br-none border-l-0  text-gray-400 cursor-default"
        >
          <FaSearch />
        </div>
        {/* {label !== "" && <label>{label}</label>} */}
        <input
          type="search"
          placeholder={label}
          className="text-xs py-[0px] h-[32px] pl-7"
          ref={search}
          onChange={(e) => handleChange(e)}
        />
      </div>
    </form>
  );
};

export default SearchBar;
