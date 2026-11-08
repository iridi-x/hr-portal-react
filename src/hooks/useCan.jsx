import { useSelector } from "react-redux";

export default function useCan() {
  const permissions = useSelector((s) => s.auth.permissions);
  return (permission) => !permission || permissions.includes(permission);
}
