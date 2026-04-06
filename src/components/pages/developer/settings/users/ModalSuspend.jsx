import { queryData } from "@/components/custom-hooks/queryData";
import { handleEscape } from "@/components/helpers/functions-general.jsx";
import MessageError from "@/components/partials/MessageError";
import ButtonSpinner from "@/components/partials/spinners/ButtonSpinner";
import {
  setError,
  setIsAccountUpdated,
  setMessage,
  setSuccess,
} from "@/store/StoreAction";
import { StoreContext } from "@/store/StoreContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import React from "react";
import { FaQuestion } from "react-icons/fa";

const ModalSuspend = ({
  mysqlApiArchive,
  msg,
  item,
  dataItem,
  queryKey,
  setSuspended,
}) => {
  const { store, dispatch } = React.useContext(StoreContext);
  const queryClient = useQueryClient();

  const roleIsSystem = dataItem.role_code == "r_is_developer";
  const firstName = roleIsSystem
    ? dataItem.user_system_fname
    : dataItem.user_other_fname;
  const lastName = roleIsSystem
    ? dataItem.user_system_lname
    : dataItem.user_other_lname;
  const email = roleIsSystem
    ? dataItem.user_system_email
    : dataItem.user_other_email;
  const fullName = `${firstName} ${lastName}`;
  const loginEmail = "cyrenemlumabas@gmail.com";

  const mutation = useMutation({
    mutationFn: (values) => queryData(mysqlApiArchive, "put", values),
    onSuccess: (data) => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: [queryKey] });

      if (data.success) {
        setSuspended(false);
        dispatch(setSuccess(true));
        dispatch(setMessage(`Record successfully suspend.`));
        if (loginEmail) dispatch(setIsAccountUpdated(true));
      }
      if (!data.success) {
        dispatch(setError(true));
        dispatch(setMessage(data.error));
        return;
      }
    },
  });

  const handleYes = async () => {
    // mutate data
    mutation.mutate({
      isActive: 0,
    });
  };

  const handleClose = () => {
    setSuspended(false);
  };

  handleEscape(() => handleClose());

  return (
    <>
      <div className="backdrop overflow-y-auto overflow-x-hidden fixed top-0 right-0 bottom-0 left-0 z-99 flex justify-center items-center w-full md:inset-0 max-h-full animate-fadeIn">
        <div className="p-1 w-[350px] animate-slideUp">
          <div className="bg-white p-6 pt-10 text-center rounded-lg">
            <FaQuestion className="my-2 mx-auto animate-bounce h-11 w-11 text-red-700" />
            <p className="text-sm">
              Suspending your own account will make you unable to login and use
              the system. You will also be automatically logged out. Do you
              still want to proceed?
            </p>
            <h3 className="text-sm py-2">{fullName}</h3>
            <p className="m-0">{email}</p>

            {store.error && <MessageError />}

            <div className="flex items-center gap-1 pt-8">
              <button
                type="submit"
                className="btn-modal-submit"
                disabled={mutation.isPending}
                onClick={handleYes}
              >
                {mutation.isPending ? <ButtonSpinner /> : "Confirm"}
              </button>
              <button
                type="reset"
                className="btn-modal-cancel"
                disabled={mutation.isPending}
                onClick={handleClose}
                autoFocus
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ModalSuspend;
