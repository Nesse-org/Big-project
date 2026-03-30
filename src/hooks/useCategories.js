import { useQuery } from "@tanstack/react-query";
import { http } from "../api/api";

const fetchCategories = async () => {
  const res = await http.get("/categories");
  return res.data;
};

export default function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
  });
}
