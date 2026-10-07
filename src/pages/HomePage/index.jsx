import { Outlet } from "react-router";

export default function HomePage() {
  return (
    <>
      <div>This is the home page</div>
      <Outlet />
    </>
  );
}
