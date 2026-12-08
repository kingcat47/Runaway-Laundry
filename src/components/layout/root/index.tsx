import { Outlet } from "react-router-dom";

import MainLayout from "../main";

export default function RootLayout() {
  return (
    <MainLayout>
      <Outlet />
    </MainLayout>
  );
}
