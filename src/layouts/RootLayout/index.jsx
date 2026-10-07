import { NavLink, Outlet, useNavigation } from "react-router";

export default function RootLayout() {
  const navigation = useNavigation();

  return (
    <main>
      <div> this is the root layout</div>

      <Outlet />
    </main>
  );
}
