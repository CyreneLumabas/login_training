import { queryData } from "@/components/custom-hooks/queryData";
import {
  InputSelect,
  InputText,
  InputTextArea,
} from "@/components/helpers/FormInputs";
import {
  apiVersion,
  formatDate,
  formatDateRange,
  getDateNow,
  handleEscape,
  isEmptyItem,
} from "@/components/helpers/functions-general";
import MessageError from "@/components/partials/MessageError";
import ModalWrapperSide from "@/components/partials/modals/ModalWrapperSide";
import ButtonSpinner from "@/components/partials/spinners/ButtonSpinner";
import {
  setError,
  setIsAdd,
  setMessage,
  setSuccess,
} from "@/store/StoreAction";
import { StoreContext } from "@/store/StoreContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Form, Formik } from "formik";
import React from "react";
import { FaTimesCircle } from "react-icons/fa";
import * as Yup from "yup";
import useQueryData from "@/components/custom-hooks/useQueryData";

const ModalAddBooking = ({ itemEdit }) => {
  const { store, dispatch } = React.useContext(StoreContext);
  const [animate, setAnimate] = React.useState("translate-x-full");

  console.log("itemEdit", itemEdit);
  const [date, setDate] = React.useState(
    isEmptyItem(itemEdit?.booking_schedule_start_date, getDateNow()).split(
      " ",
    )[0],
  );
  const [slotTime, setSlotTime] = React.useState(
    formatDateRange(
      itemEdit?.booking_schedule_start_date,
      itemEdit?.booking_schedule_end_date,
      "",
      "time",
    ),
  );
  const practitionerId = store.credentials.data.practitioner_aid;
  const [serviceId, setServiceId] = React.useState(
    isEmptyItem(`${itemEdit?.booking_services_id}`, ""),
  );

  const {
    isFetching,
    isLoading,
    error,
    data: service,
  } = useQueryData(
    `${apiVersion}/booking/filter-service-practitioner-by-date`, // endpoint
    "post", // method
    "booking/filter-service-practitioner-by-date", // key
    {
      practitionerId: practitionerId, // payload
      date: date,
    },
    {
      practitionerId, // id
      date: date,
    },
    true, // refetchOnWindowFocus
  );

  const {
    isFetching: isFetchingAvailableTime,
    isLoading: isLoadingAvailableTime,
    error: errorAvailableTime,
    data: availableTime,
  } = useQueryData(
    `${apiVersion}/booking/filter-service-practitioner-time-by-date`, // endpoint
    "post", // method
    "booking/filter-service-practitioner-time-by-date", // key
    {
      practitionerId: practitionerId, // payload
      date: date,
    },
    {
      practitionerId, // id
      date: date,
    },
    true, // refetchOnWindowFocus
  );

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (values) =>
      queryData(
        itemEdit
          ? `${apiVersion}/booking/${itemEdit?.booking_aid}`
          : `${apiVersion}/booking`,
        itemEdit ? "put" : "post",
        values,
      ),
    onSuccess: (data) => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["booking"] });

      // show error box
      if (!data.success) {
        dispatch(setError(true));
        dispatch(setMessage(data.error));
      } else {
        dispatch(setIsAdd(false));
        dispatch(setSuccess(true));
        dispatch(setMessage(`Successfuly ${itemEdit ? `updated.` : "added."}`));
      }
    },
  });

  console.log("itemEdit", itemEdit);

  const initVal = {
    ...itemEdit,
    available_date: isEmptyItem(
      itemEdit?.booking_schedule_start_date,
      "",
    ).split(" ")[0],
  };

  const yupSchema = Yup.object({
    // booking_first_name: Yup.string().required("Required"),
  });

  const handleClose = () => {
    setAnimate("translate-x-full"); // set animation
    setTimeout(() => {
      dispatch(setIsAdd(false)); // clear the modal
      dispatch(setError(false)); // clear the modal
    }, 200);
  };

  handleEscape(() => handleClose());

  React.useEffect(() => {
    setAnimate("");
  }, []);

  return (
    <>
      <ModalWrapperSide
        handleClose={handleClose}
        className={`transition-all ease-in-out transform duration-200 ${animate}`}
      >
        <div className="modal-header relative mb-2">
          <h3 className="text-dark text-sm">
            {itemEdit ? "Update" : "Add"} booking
          </h3>
          <button
            type="button"
            className="absolute top-0 right-4"
            onClick={handleClose}
            disabled={mutation.isPending}
          >
            <FaTimesCircle className="text-secondary text-lg" />
          </button>
        </div>
        <div className="modal-body">
          <Formik
            initialValues={initVal}
            validationSchema={yupSchema}
            onSubmit={async (values, { setSubmitting, resetForm }) => {
              dispatch(setError(false));
              mutation.mutate({
                ...values,
                slotTime,
              }); // mutate data
            }}
          >
            {(props) => {
              return (
                <Form className="h-full">
                  <div className="modal-form-container">
                    <div className="modal-container">
                      <ul className="grid grid-cols-[4rem_1fr]">
                        <li className="font-bold">Client:</li>
                        <li>{itemEdit?.client_fullname}</li>
                        <li className="font-bold">Email:</li>
                        <li>{itemEdit?.booking_client_email}</li>
                        <li className="font-bold">Contact:</li>
                        <li>{itemEdit?.booking_client_phone}</li>
                      </ul>
                      <div className="relative my-6">
                        <InputText
                          label="Date"
                          type="date"
                          name="available_date"
                          disabled={mutation.isPending}
                          onChange={(e) => setDate(e.target.value)}
                        />
                      </div>

                      <div className="relative mb-6">
                        <InputSelect
                          label="Service"
                          type="text"
                          name="booking_services_id"
                          disabled={mutation.isPending}
                          onChange={(e) => setServiceId(e.target.value)}
                        >
                          <optgroup label="Select a service">
                            <option value="" hidden></option>
                            {isLoading || isFetching ? (
                              <option value={""}>...Loading</option>
                            ) : error ? (
                              <option value={""}>Server Error</option>
                            ) : (
                              service?.data?.map((item, key) => {
                                return (
                                  <option
                                    key={key}
                                    value={item.schedule_services_id}
                                  >
                                    {item.schedule_services_name}
                                  </option>
                                );
                              })
                            )}
                          </optgroup>
                        </InputSelect>
                      </div>
                      <div className="relative mb-6">
                        <InputSelect
                          label="Available slot time"
                          type="text"
                          name="booking_schedule_id"
                          disabled={mutation.isPending}
                          onChange={(e) =>
                            setSlotTime(
                              e.target.options[e.target.selectedIndex].text,
                            )
                          }
                        >
                          <optgroup label="Select a service">
                            <option value="" hidden></option>
                            {isLoadingAvailableTime ||
                            isFetchingAvailableTime ? (
                              <option value={""}>...Loading</option>
                            ) : errorAvailableTime ? (
                              <option value={""}>Server Error</option>
                            ) : (
                              <>
                                <option
                                  value={itemEdit?.booking_schedule_id}
                                  disabled
                                >
                                  {formatDateRange(
                                    itemEdit?.booking_schedule_start_date,
                                    itemEdit?.booking_schedule_end_date,
                                    "",
                                    "time",
                                  )}
                                </option>
                                {availableTime?.data?.map((item, key) => {
                                  return item?.booking_aid === null ? (
                                    <option key={key} value={item.schedule_aid}>
                                      {formatDateRange(
                                        item.schedule_start_date,
                                        item.schedule_end_date,
                                        "",
                                        "time",
                                      )}
                                    </option>
                                  ) : (
                                    ""
                                  );
                                })}
                              </>
                            )}
                          </optgroup>
                        </InputSelect>
                      </div>
                      <div className="relative mb-6">
                        <InputTextArea
                          label="Remarks"
                          type="text"
                          name="booking_remarks"
                          disabled={mutation.isPending}
                        />
                      </div>

                      {store.error && <MessageError />}
                    </div>

                    <div className="modal-action">
                      <button
                        type="submit"
                        disabled={mutation.isPending || !props.dirty}
                        className="btn-modal-submit relative"
                      >
                        {mutation.isPending ? (
                          <ButtonSpinner />
                        ) : itemEdit ? (
                          "Save"
                        ) : (
                          "Add"
                        )}
                      </button>
                      <button
                        type="reset"
                        className="btn-modal-cancel"
                        onClick={handleClose}
                        disabled={mutation.isPending}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </Form>
              );
            }}
          </Formik>
        </div>
      </ModalWrapperSide>
    </>
  );
};

export default ModalAddBooking;
