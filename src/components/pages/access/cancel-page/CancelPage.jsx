import ModalError from "@/components/partials/modals/ModalError";
import ButtonSpinner from "@/components/partials/spinners/ButtonSpinner";
import { StoreContext } from "@/store/StoreContext";
import React from "react";

const CancelPage = () => {
  const { store, dispatch } = React.useContext(StoreContext);
  const wfdUrlRedirection = JSON.parse(
    localStorage.getItem("wfdUrlRedirection")
  );

  React.useEffect(() => {
    window.location.replace(wfdUrlRedirection);
  }, []);

  return (
    <>
      <div
        className="relative flex justify-center items-center "
        style={{ transform: "translateY(clamp(5rem,12vw,8rem))" }}
      >
        <div className="w-96 p-6">
          <div className="flex items-start justify-center gap-2">
            <p className="text-center mb-0">Loading, please wait...</p>
            <ButtonSpinner />
          </div>
        </div>
      </div>

      {store.error && <ModalError />}
    </>
  );
};

export default CancelPage;
