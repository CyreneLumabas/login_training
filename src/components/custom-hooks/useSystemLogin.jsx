import { checkLocalStorage } from "@/components/helpers/CheckLocalStorage";
import { apiVersion } from "@/components/helpers/functions-general";
import { checkRoleToRedirect } from "@/components/helpers/login-functions";
import { setIsLogin } from "@/store/StoreAction";
import { StoreContext } from "@/store/StoreContext";
import React from "react";
import { queryData } from "./queryData";

const useSystemLogin = (navigate) => {
  const { store, dispatch } = React.useContext(StoreContext);
  const [loginLoading, setLoading] = React.useState(true);

  React.useEffect(() => {
    setLoading(true);
    const fetchLogin = async () => {
      const login = await queryData(`${apiVersion}/user-system/token`, "post", {
        token: checkLocalStorage().token,
      });

      if (typeof login === "undefined" || !login.success) {
        localStorage.removeItem("awhaitoken");
        setLoading(false);
      } else {
        checkRoleToRedirect(navigate, login.data);
        // setLoading(false);
      }
    };
    if (
      checkLocalStorage() !== null &&
      checkLocalStorage().token !== undefined
    ) {
      fetchLogin();
      dispatch(setIsLogin(false));
    } else {
      setLoading(false);
      dispatch(setIsLogin(true));
    }
  }, []);

  return { loginLoading };
};

export default useSystemLogin;
