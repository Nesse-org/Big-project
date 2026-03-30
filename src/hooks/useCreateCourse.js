import { useMutation, useQueryClient } from "@tanstack/react-query";
import { http } from "../api/api";

const createCourse = async (newCourse) => {
  const res = await http.post("/courses", newCourse);
  return res.data;
};

export default function useCreateCourse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCourse,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["courses"] });
    },
  });
}
