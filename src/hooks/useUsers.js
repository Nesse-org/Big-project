import { useQuery } from "@tanstack/react-query";
import { http } from "../api/api";

const getUsers = async () => {
  const res = await http.get("/users");
  return res.data;
};
export default function useUsers() {
  return useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });
}
