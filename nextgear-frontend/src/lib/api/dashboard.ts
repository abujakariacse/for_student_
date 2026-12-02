

import { authFetch } from "../core/server";


export const getOwnerDashboardInfo = async () => {
  const api = `${process.env.NEXT_PUBLIC_API_URL}/owner-dashboard-info`;
  const res = await authFetch(api);
  return res;
}


export const getAdminDashboardInfo = async () => {
  const api = `${process.env.NEXT_PUBLIC_API_URL}/admin-dashboard-info`;
  const res = await authFetch(api);
  return res;
}
