export type User = {
  id: string;
  name: string;
  email: string;
}

export type UserCreateDto = {
  name: string;
  email: string;
}

export type UserUpdateDto = {
  name: string;
}