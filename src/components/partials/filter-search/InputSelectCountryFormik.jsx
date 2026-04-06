import useQueryData from "@/components/custom-hooks/useQueryData";
import { InputSelect } from "@/components/helpers/FormInputs";
import {
  apiVersion,
  isEmptyItem,
} from "@/components/helpers/functions-general";
import React from "react";

const InputSelectCountryFormik = ({ mutation, props }) => {
  const {
    isLoading,
    isFetching,
    error,
    data: country,
  } = useQueryData(
    `${apiVersion}/list-of-country`, // endpoint
    "get", // method
    "list-of-country" // key
  );

  const handleChange = (e, props) => {
    props.setFieldValue("children_country_name", e.target.value);
    props.setFieldValue(
      "children_country_code",
      e.target[e.target.selectedIndex].id
    );
  };

  return (
    <>
      <div className="relative mb-6">
        <InputSelect
          label="Country"
          type="text"
          name="country_name"
          onChange={(e) => handleChange(e, props)}
          disabled={mutation.isPending || isLoading || mutation.isLoading}
        >
          <optgroup label="Select a country">
            <option value="">--</option>
            {Object.values(isEmptyItem(country?.data, []))?.map((item, key) => {
              return (
                <option
                  key={key}
                  value={item}
                  id={Object.keys(isEmptyItem(country?.data, []))[key]}
                >
                  {item} ({Object.keys(isEmptyItem(country?.data, []))[key]})
                </option>
              );
            })}
          </optgroup>
        </InputSelect>
      </div>
    </>
  );
};

export default InputSelectCountryFormik;
