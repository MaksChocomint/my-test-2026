export type User = {
  id: string;
  name: string;
  avatar: string;
  createdAt: string;
};

export type UserFormValues = {
  name: string;
  avatar: string;
};

type RawId = string | number;

export type UserDto = {
  id: RawId;
  name: string;
  avatar: string;
  createdAt: string;
};
