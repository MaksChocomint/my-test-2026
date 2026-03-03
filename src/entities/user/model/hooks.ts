import { useQuery } from "@tanstack/react-query";
import { userApi } from "../api/user-api";
import { USERS_QUERY_KEY } from "./query-keys";

export const useUsersQuery = () => {
  return useQuery({
    queryKey: USERS_QUERY_KEY,
    queryFn: userApi.getUsers,
    staleTime: 60000,
  });
};
