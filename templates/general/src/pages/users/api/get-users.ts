"use server";

import { cookies } from "next/headers";

export const getServerUsers = async () => {
  "use server";
  const cookiesList = await cookies();
  console.log(cookiesList.get("Authorization"));
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await response.json();
    return users;
  } catch (e) {
    console.log(e);
  }
};
