import { queryData } from "@/components/custom-hooks/queryData";
import { apiVersion } from "@/components/helpers/functions-general";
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

const ModalConfirmEmailChange = ({ initVal, setEmailConfirmation }) => {
  const { store, dispatch } = React.useContext(StoreContext);
  const [show, setShow] = React.useState("show");
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (values) =>
      queryData(`${apiVersion}/other-user/${initVal?.user_id}`, "put", values),
    onSuccess: (data) => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["other-user"] });

      console.log("data.success", data.success);
      // show error box
      if (!data.success) {
        dispatch(setError(true));
        dispatch(setMessage(data.error));
      } else {
        setEmailConfirmation(false);
        dispatch(setSuccess(true));
        dispatch(
          setMessage(
            `Please check your email to continue updating your email. You will be automatically logged out.`,
          ),
        );
        dispatch(setIsAccountUpdated(true));
        localStorage.removeItem("awhaitoken");
      }
    },
  });

  const handleClose = () => {
    setShow("");
    setTimeout(() => {
      setEmailConfirmation(false);
    }, 300);
  };
  const handleYes = () => {
    mutation.mutate({ ...initVal });
  };

  return (
    <div className="bg-dark/50 overflow-y-auto overflow-x-hidden fixed top-0 right-0 bottom-0 left-0 z-99 flex justify-center items-center w-full md:inset-0 max-h-full animate-fadeIn">
      <div className="p-1 w-[350px] animate-slideUp">
        <div className="bg-white p-6 pt-10 text-center rounded-lg">
          <FaQuestion className="my-2 mx-auto animate-bounce h-11 w-11 text-red-700" />
          <p className="text-sm">Are you sure you want to change your email?</p>
          <div className="flex items-center gap-1 pt-8">
            <button
              type="submit"
              className="btn-modal-submit"
              disabled={mutation.isPending}
              onClick={handleYes}
              autoFocus
            >
              {mutation.isPending ? <ButtonSpinner /> : "Yes, Confirm"}
            </button>
            <button
              type="reset"
              className="btn-modal-cancel"
              disabled={mutation.isPending}
              onClick={handleClose}
            >
              No, Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalConfirmEmailChange;
