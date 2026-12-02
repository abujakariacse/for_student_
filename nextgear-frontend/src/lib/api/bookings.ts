

import { authFetch } from "../core/server";


export const getBookingsByUserId = async () => {
  const api = `${process.env.NEXT_PUBLIC_API_URL}/rentals`;
  const res = await authFetch(api);
  return res;
}

export const getAllBookings = async () => {
  const api = `${process.env.NEXT_PUBLIC_API_URL}/all-rentals`;
  const res = await authFetch(api);
  return res;
}
