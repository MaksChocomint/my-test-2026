import { apiClient } from "@/shared/api";
import { User, UserDto, UserFormValues } from "../model/types";

const normalizeUser = (dto: UserDto): User => {
  return {
    id: String(dto.id),
    name: dto.name,
    avatar: dto.avatar,
    createdAt: dto.createdAt,
  };
};

export const userApi = {
  async getUsers(): Promise<User[]> {
    const response = await apiClient.get<UserDto[]>("/users");
    return response.data.map(normalizeUser);
  },

  async createUser(payload: UserFormValues): Promise<User> {
    const response = await apiClient.post<UserDto>("/users", payload);
    return normalizeUser(response.data);
  },

  async updateUser(id: string, payload: UserFormValues): Promise<User> {
    const response = await apiClient.put<UserDto>(`/users/${id}`, payload);
    return normalizeUser(response.data);
  },

  async deleteUser(id: string): Promise<void> {
    await apiClient.delete(`/users/${id}`);
  },
};
