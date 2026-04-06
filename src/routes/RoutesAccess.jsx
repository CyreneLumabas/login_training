import { devNavUrl } from "@/components/helpers/functions-general";
import CreatePasswordOther from "@/components/pages/access/create-password/CreatePasswordOther";
import ForgotPasswordOther from "@/components/pages/access/forgot-password/ForgotPasswordOther";
import OtherLogin from "@/components/pages/access/login/OtherLogin";

export const routesAccess = [
  {
    path: `${devNavUrl}/`,
    element: <OtherLogin />,
  },
  {
    path: `${devNavUrl}/login`,
    element: <OtherLogin />,
  },
  {
    path: `${devNavUrl}/forgot-password`,
    element: <ForgotPasswordOther />,
  },
  {
    path: `${devNavUrl}/create-password`,
    element: <CreatePasswordOther />,
  },
];
