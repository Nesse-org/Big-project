import { useMutation, useQueryClient } from "@tanstack/react-query";
import { http } from "../api/api";

const updateCourse = async (updatedCourse) => {
  const res = await http.put(`/courses/${updatedCourse.id}`, updatedCourse);
  return res.data;
};

export default function useUpdateCourse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateCourse,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["courses"] });
    },
  });
}
  