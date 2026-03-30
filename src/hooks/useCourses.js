import { useQuery } from "@tanstack/react-query";
import { http } from "../api/api";

const fetchCourses = async () => {
  const res = await http.get("/courses");
  return res.data;
};
export default function useCourses() {
  return useQuery({
    queryKey: ["courses"],
    queryFn: fetchCourses,
  });
}
