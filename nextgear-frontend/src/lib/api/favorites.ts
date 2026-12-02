

import { authFetch } from "../core/server";


export const getMyFavorites = async () => {
  const api = `${process.env.NEXT_PUBLIC_API_URL}/my-favorites`;
  const res = await authFetch(api);
  return res;
}
