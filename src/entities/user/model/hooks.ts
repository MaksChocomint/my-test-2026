import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { User, UserFormValues } from "./types";
import { userApi } from "../api/user-api";
import { USERS_QUERY_KEY } from "./query-keys";

export const useUsersQuery = () => {
  return useQuery({
    queryKey: USERS_QUERY_KEY,
    queryFn: userApi.getUsers,
    staleTime: 60000,
  });
};

type UserMutationCallbacks<T> = {
  onSuccess?: (result: T) => void | Promise<void>;
  onError?: (error: unknown) => void;
};

type UpdateUserPayload = {
  id: string;
  values: UserFormValues;
};

export const useCreateUserMutation = (
  callbacks: UserMutationCallbacks<User> = {},
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: userApi.createUser,
    onSuccess: async (createdUser) => {
      await queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEY });
      await callbacks.onSuccess?.(createdUser);
    },
    onError: callbacks.onError,
  });
};

export const useUpdateUserMutation = (
  callbacks: UserMutationCallbacks<User> = {},
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, values }: UpdateUserPayload) =>
      userApi.updateUser(id, values),
    onSuccess: async (updatedUser) => {
      await queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEY });
      await callbacks.onSuccess?.(updatedUser);
    },
    onError: callbacks.onError,
  });
};

export const useDeleteUserMutation = (
  callbacks: UserMutationCallbacks<void> = {},
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => userApi.deleteUser(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEY });
      await callbacks.onSuccess?.();
    },
    onError: callbacks.onError,
  });
};
