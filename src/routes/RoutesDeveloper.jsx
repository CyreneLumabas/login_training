import {
  devNavUrl,
  UrlDeveloper,
} from "@/components/helpers/functions-general";
import Booking from "@/components/pages/developer/booking/Booking";
import Other from "@/components/pages/developer/settings/users/other/Other";
import Roles from "@/components/pages/developer/settings/users/roles/Roles";

export const routesDeveloper = [
  {
    path: `${devNavUrl}/${UrlDeveloper}/`,
    element: <Booking />,
  },
  {
    path: `${devNavUrl}/${UrlDeveloper}/booking`,
    element: <Booking />,
  },
  {
    path: `${devNavUrl}/${UrlDeveloper}/settings/users/roles`,
    element: <Roles />,
  },
  {
    path: `${devNavUrl}/${UrlDeveloper}/settings/users/other`,
    element: <Other />,
  },
];
