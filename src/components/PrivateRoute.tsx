import Cookies from "js-cookie";
import type { JSX } from "react";
import { Navigate } from "react-router-dom";

type Props = {
  children: JSX.Element;
};

const PrivateRoute = ({ children }: Props) => {
  const token = Cookies.get("token");
  return token ? children : <Navigate to="/login" replace />;
};
export default PrivateRoute;
