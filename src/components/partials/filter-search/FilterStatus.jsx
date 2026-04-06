import React from "react";

const FilterStatus = ({
  filterData,
  setFilterData,
  setIsFilter,
  setPage,
  statusArray = null,
}) => {
  const handleChangefilterData = (e) => {
    setFilterData(e.target.value);
    setIsFilter(false);
    if (e.target.value !== "all" && e.target.value !== "") {
      setIsFilter(true);
    }
    setPage(1);
  };

  return (
    <>
      <div className="flex items-center gap-2">
        <div className="relative w-28 ">
          <label>Status</label>
          {statusArray ? (
            <>
              <select
                name="status"
                value={filterData}
                onChange={(e) => handleChangefilterData(e)}
                className="text-xs py-0 h-8"
              >
                {statusArray?.map((item, key) => {
                  return (
                    <option key={key} value={item.code}>
                      {item.name}
                    </option>
                  );
                })}
              </select>
            </>
          ) : (
            <>
              <select
                name="status"
                value={filterData}
                onChange={(e) => handleChangefilterData(e)}
                className="text-xs py-0 h-8"
              >
                <option value="all">All</option>
                <option value="1">Active</option>
                <option value="0">Inactive</option>
              </select>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default FilterStatus;
