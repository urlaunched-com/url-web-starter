"use client";

import { useQuery } from "@tanstack/react-query";
import { getUsers } from "@/pages/users";

const Users = () => {
  const { data } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });
  return (
    <div>
      {/* eslint-disable-next-line react/jsx-no-literals */}
      <h1>Users</h1>
      <ul>{data?.map((user: any) => <li key={user.id}>{user.name}</li>)}</ul>
    </div>
  );
};

export default Users;
