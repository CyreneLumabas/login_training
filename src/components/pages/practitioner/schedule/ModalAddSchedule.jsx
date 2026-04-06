import { queryData } from "@/components/custom-hooks/queryData";
import useQueryData from "@/components/custom-hooks/useQueryData";
import {
  InputSelect,
  InputText,
  InputTextArea,
} from "@/components/helpers/FormInputs";
import {
  apiVersion,
  convertTimeToDecimal,
  formatDate,
  generateTimeSlots,
  getDurationFromHoursAndMinutes,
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
import { FieldArray, Form, Formik } from "formik";
import React from "react";
import { FaTimesCircle, FaTrash } from "react-icons/fa";
import { IoTimerOutline } from "react-icons/io5";
import * as Yup from "yup";

const ModalAddSchedule = ({ itemEdit, itemData }) => {
  const { store, dispatch } = React.useContext(StoreContext);
  const [animate, setAnimate] = React.useState("translate-x-full");
  // practitioner
  const [removeTimeSlot, setRemoveTimeSlot] = React.useState([]);
  const [editSlotTime, setEditSlotTime] = React.useState(false);

  let practitionerId = store.credentials.data.practitioner_aid;

  const {
    isLoading: isLoadingDataPractitioner,
    isFetching: isFetchingDataPractitioner,
    error: errorDataPractitioner,
    data: dataPractitionerServices,
  } = useQueryData(
    `${apiVersion}/practitioner-services/read-practitioner-services-by-practitioner-id/${
      practitionerId || 0
    }`, // endpoint
    "post", // method
    "practitioner-services/read-practitioner-services-by-practitioner-id", // key
    {},
    { practitionerId },
    true, // refetchOnWindowFocus
  );

  const filterActivePractitionerServices =
    dataPractitionerServices?.data.filter(
      (item) => item.practitioner_services_is_active == 1,
    );

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (values) =>
      queryData(
        itemEdit
          ? `${apiVersion}/schedule/${itemEdit.schedule_aid}`
          : `${apiVersion}/schedule`,
        itemEdit ? "put" : "post",
        values,
      ),
    onSuccess: (data) => {
      // Invalidate and refetch
      queryClient.invalidateQueries({
        queryKey: ["schedule/filter-by-year-month"],
      });
      queryClient.invalidateQueries({
        queryKey: ["booking/filter-by-year-month"],
      });

      // show error box
      if (!data.success) {
        dispatch(setError(true));
        dispatch(setMessage(data.error));
      } else {
        dispatch(setIsAdd(false));
        dispatch(setSuccess(true));
        dispatch(
          setMessage(`Successfully ${itemEdit ? `updated.` : "added."}`),
        );
      }
    },
  });

  const initVal = {
    schedule_remarks: itemEdit ? itemEdit.schedule_remarks : "",
    schedule_practitioner_id: practitionerId,
    schedule_services_id: itemEdit ? itemEdit.schedule_services_id : "",
    schedule_services_name: itemEdit ? itemEdit.schedule_services_name : "",
    schedule_practitioner_email: store.credentials.data.practitioner_email,
    schedule_practitioner_first_name:
      store.credentials.data.practitioner_first_name,
    schedule_practitioner_last_name:
      store.credentials.data.practitioner_last_name,
    schedule_practitioner_id_old: itemEdit
      ? itemEdit.schedule_practitioner_id
      : "",

    start_date: itemEdit
      ? itemEdit.schedule_start_date.split(" ")[0]
      : itemData.originalDate,
    end_date: itemEdit
      ? itemEdit.schedule_end_date.split(" ")[0]
      : itemData.originalDate,
    start_time: itemEdit
      ? `${itemEdit.schedule_start_date.split(" ")[1].split(":")[0]}:${
          itemEdit.schedule_start_date.split(" ")[1].split(":")[1]
        }`
      : "",
    end_time: itemEdit
      ? `${itemEdit.schedule_end_date.split(" ")[1].split(":")[0]}:${
          itemEdit.schedule_end_date.split(" ")[1].split(":")[1]
        }`
      : "",

    schedule_start_date: itemEdit ? itemEdit.schedule_start_date : "",
    schedule_end_date: itemEdit ? itemEdit.schedule_end_date : "",

    schedule_start_date_old: itemEdit ? itemEdit.schedule_start_date : "",
    schedule_end_date_old: itemEdit ? itemEdit.schedule_end_date : "",
    time_array: [],

    array_count: 0,
    hours: "1",
    minutes: "0",
    duration: "",
    duration_decimal: "",
    time_array_create_count: 0,
    timeslots_array: 0,
  };

  const yupSchema = Yup.object({
    schedule_services_id: Yup.string().required("Required"),
    start_time: itemEdit ? Yup.string() : Yup.string().required("Required"),
    end_time: itemEdit ? Yup.string() : Yup.string().required("Required"),
    hours: itemEdit ? Yup.string() : Yup.string().required("Required"),
    minutes: itemEdit ? Yup.string() : Yup.string().required("Required"),
    time_array: itemEdit ? Yup.array() : Yup.array().min(1, "Required."),
    schedule_remarks: Yup.string().required("Required"),
  });

  const handleClose = () => {
    setAnimate("translate-x-full"); // set animation
    setTimeout(() => {
      dispatch(setIsAdd(false)); // clear the modal
      dispatch(setError(false)); // clear the modal
    }, 200);
  };

  React.useEffect(() => {
    setAnimate("");
  }, []);
  const handleReset = () => {
    setEditSlotTime(false);
    setRemoveTimeSlot([]);
  };
  const handleDelete = (key) => {
    setRemoveTimeSlot((currentData) => [
      ...currentData,
      {
        key,
      },
    ]);
  };

  return (
    <>
      <ModalWrapperSide
        handleClose={handleClose}
        className={`transition-all ease-in-out transform duration-200 pb-0 max-w-[30rem] ${animate}`}
      >
        <div className="modal-header relative mb-2">
          <h3 className="text-dark text-sm">
            {itemEdit ? "Update" : "Add"} Schedule
          </h3>
          <button
            type="button"
            className="absolute top-0 right-4"
            onClick={handleClose}
            disabled={mutation.isPending}
          >
            <FaTimesCircle className="text-dark text-lg" />
          </button>
        </div>
        <div className="modal-body">
          <Formik
            initialValues={initVal}
            validationSchema={yupSchema}
            onSubmit={async (values, { setSubmitting, resetForm }) => {
              // return console.log("values", values);
              dispatch(setError(false)); // clear the modal
              let newArrayData = [];
              if (values.time_array.length > 0) {
                for (let i = 0; i < values.time_array.length; i++) {
                  newArrayData.push({
                    startTime: values[`startTime${i}`],
                    endTime: values[`endTime${i}`],
                  });
                }
              }

              mutation.mutate({ ...values, time_array: newArrayData }); // mutate data
            }}
          >
            {(props) => {
              props.values.schedule_start_date =
                props.values.start_date + " " + props.values.start_time + ":00";
              props.values.schedule_end_date =
                props.values.end_date + " " + props.values.end_time + ":00";

              // VALIDATION FOR ADDING SCHEDULE IN GENERAL AVAILABLE
              if (!itemEdit) {
                if (
                  props.values.start_time != "" &&
                  props.values.end_time != ""
                ) {
                  // SET DATETIME
                  if (
                    Number(props.values.start_time.split(":").join("")) >=
                    Number(props.values.end_time.split(":").join(""))
                  ) {
                    props.values.end_time =
                      `${
                        Number(props.values.start_time.split(":")[1]) + 15 == 60
                          ? `${
                              Number(props.values.start_time.split(":")[0]) < 9
                                ? "0"
                                : ""
                            }${
                              Number(props.values.start_time.split(":")[0]) + 1
                            }`
                          : props.values.start_time.split(":")[0]
                      }` +
                      ":" +
                      `${
                        Number(props.values.start_time.split(":")[1]) + 15 == 60
                          ? "00"
                          : Number(props.values.start_time.split(":")[1]) + 15
                      }`;
                  }

                  let item = getDurationFromHoursAndMinutes(
                    props.values.start_time,
                    props.values.end_time,
                  );

                  if (props.values.hours != "" && props.values.minutes != "") {
                    props.values.duration = Number(
                      convertTimeToDecimal(
                        props.values.hours,
                        props.values.minutes,
                        0,
                      ),
                    );

                    props.values.time_array_create_count =
                      item.decimal > 0 && props.values.duration > 0
                        ? Math.ceil(item.decimal / props.values.duration)
                        : 0;
                  }
                }

                if (!editSlotTime) {
                  generateTimeSlots(props.values, removeTimeSlot);
                }
              }

              return (
                <Form className="h-full">
                  <div className="modal-form-container">
                    <div className="modal-container">
                      <div className="mb-6">
                        <li className="font-bold text-base ">
                          {formatDate(
                            props.values.start_date,
                            "--",
                            "dateWithWeekName",
                          )}
                        </li>
                      </div>
                      <div className="relative w-full mt-6">
                        <div className="relative mt-2 mb-1">
                          <InputSelect
                            label="Services"
                            type="text"
                            name="schedule_services_id"
                            disabled={mutation.isPending}
                            onChange={(e) => {
                              const serviceName =
                                e.target.options[e.target.selectedIndex].text;
                              props.setFieldValue(
                                "schedule_services_name",
                                serviceName,
                              );
                            }}
                          >
                            <optgroup label="Select a Services">
                              <option value="" hidden>
                                {isFetchingDataPractitioner
                                  ? "Loading..."
                                  : errorDataPractitioner
                                    ? "Server Error"
                                    : filterActivePractitionerServices?.length ==
                                        0
                                      ? "No Data"
                                      : "--"}
                              </option>
                              {filterActivePractitionerServices?.length > 0 &&
                                filterActivePractitionerServices?.map(
                                  (item, key) => {
                                    return (
                                      <option
                                        key={key}
                                        value={
                                          item.practitioner_services_service_id
                                        }
                                      >
                                        {
                                          item.practitioner_services_service_name
                                        }
                                      </option>
                                    );
                                  },
                                )}
                            </optgroup>
                          </InputSelect>
                        </div>
                        <i className="text-[10px] text-gray-500 block mb-5">
                          Please select a services to proceed.
                        </i>
                      </div>
                      {!itemEdit ? (
                        <>
                          <div className="mb-5">
                            <div className="flex items-center justify-between gap-2 ">
                              <div className="relative w-full">
                                <InputText
                                  label="Start time"
                                  type="time"
                                  name="start_time"
                                  disabled={mutation.isPending}
                                  onChange={() => {
                                    setEditSlotTime(false);
                                    setRemoveTimeSlot([]);
                                  }}
                                />
                              </div>
                              <div className="relative w-full">
                                <InputText
                                  label="End time"
                                  type="time"
                                  name="end_time"
                                  min={props.values.start_time}
                                  disabled={mutation.isPending}
                                  onChange={() => {
                                    setEditSlotTime(false);
                                    setRemoveTimeSlot([]);
                                  }}
                                />
                              </div>
                            </div>
                            <i className="text-[10px] text-gray-500 block pb-2 mt-1">
                              Please select a time range when you are available.
                            </i>
                          </div>
                          <div className="flex flex-col">
                            <div className="mb-2">
                              <div className="flex gap-2 ">
                                <IoTimerOutline className="size-5" />{" "}
                                <p className="font-semibold text-sm">
                                  Appointment duration
                                </p>
                              </div>
                              <p>How long should each appointment last?</p>
                            </div>
                            <div className="flex items-center justify-between gap-2 mb-6">
                              <div className="relative w-full">
                                <InputText
                                  label="Hours"
                                  type="text"
                                  name="hours"
                                  number="number"
                                  disabled={mutation.isPending}
                                  onChange={() => {
                                    setEditSlotTime(false);
                                    setRemoveTimeSlot([]);
                                  }}
                                />
                              </div>
                              <div className="relative w-full">
                                <InputText
                                  label="Mins."
                                  type="text"
                                  name="minutes"
                                  number="number"
                                  disabled={mutation.isPending}
                                  onChange={() => {
                                    setEditSlotTime(false);
                                    setRemoveTimeSlot([]);
                                  }}
                                />
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col">
                            <div className="mb-2">
                              <div className="flex gap-2 ">
                                <IoTimerOutline className="size-5" />{" "}
                                <p className="font-semibold text-sm">
                                  Appointment Schedule
                                  {props.values.time_array?.length > 0 && (
                                    <span
                                      className="ml-4 underline cursor-pointer font-normal text-[10px]! inline-block"
                                      onClick={() => {
                                        handleReset();
                                      }} // remove a friend at this key
                                    >
                                      Reset
                                    </span>
                                  )}
                                </p>
                              </div>
                              <p className="mb-0">
                                Set when you're regularly available for
                                appointments
                                <br />
                                <i className="text-[10px] text-gray-500 leading-">
                                  Note: This per schedule will be available upon
                                  successfull creation{" "}
                                </i>
                              </p>
                              {props.values.time_array?.length == 0 && (
                                <span className="text-red-600 text-[10px]">
                                  Start time, end time, and appointment duration
                                  is required
                                </span>
                              )}
                            </div>
                            <div className="grid grid-cols-[10px_1fr_1fr_10px] items-center justify-between gap-2  "></div>
                            <div className="grid grid-cols-[10px_1fr_1fr_10px] items-center justify-between gap-2  mb-5">
                              <FieldArray
                                name="time_array"
                                render={(arrayHelpers) => (
                                  <>
                                    {props.values.time_array.map(
                                      (item, key) => (
                                        <React.Fragment key={key}>
                                          <span>{key + 1}.</span>
                                          <div
                                            className="relative w-full"
                                            onClick={() =>
                                              setEditSlotTime(true)
                                            }
                                          >
                                            <InputText
                                              label=""
                                              type="time"
                                              name={`startTime${key}`}
                                              onChange={(e) =>
                                                props.setFieldValue(
                                                  `startTime${key}`,
                                                  e.target.value,
                                                )
                                              }
                                              disabled={
                                                mutation.isPending || key == 0
                                              }
                                            />
                                          </div>
                                          <div
                                            className="relative w-full"
                                            onClick={() =>
                                              setEditSlotTime(true)
                                            }
                                          >
                                            <InputText
                                              label=""
                                              type="time"
                                              name={`endTime${key}`}
                                              onChange={(e) =>
                                                props.setFieldValue(
                                                  `endTime${key}`,
                                                  e.target.value,
                                                )
                                              }
                                              disabled={
                                                mutation.isPending ||
                                                key + 1 ==
                                                  props.values.time_array.length
                                              }
                                            />
                                          </div>
                                          <div>
                                            {key != 0 &&
                                              key + 1 !=
                                                props.values.time_array
                                                  .length && (
                                                <button
                                                  type="button"
                                                  onClick={() => {
                                                    setEditSlotTime(false);
                                                    handleDelete(key);
                                                  }} // remove a friend at this key
                                                >
                                                  <FaTrash className="size-2.5" />
                                                </button>
                                              )}
                                          </div>
                                        </React.Fragment>
                                      ),
                                    )}
                                  </>
                                )}
                              />
                            </div>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="grid grid-cols-2 items-center justify-between gap-2  mb-6">
                            <div className="relative w-full">
                              <InputText
                                label="Start time"
                                type="time"
                                name="start_time"
                                disabled={mutation.isPending}
                              />
                            </div>
                            <div className="relative w-full">
                              <InputText
                                label="End time"
                                type="time"
                                name="end_time"
                                disabled={mutation.isPending}
                              />
                            </div>
                          </div>
                        </>
                      )}
                      <div className="relative mb-6">
                        <InputTextArea
                          label="Remarks"
                          type="text"
                          name="schedule_remarks"
                          className="min-h-60"
                          disabled={mutation.isPending}
                          onClick={() => setEditSlotTime(true)}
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

export default ModalAddSchedule;
