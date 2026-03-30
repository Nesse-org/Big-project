import { useMutation, useQueryClient } from "@tanstack/react-query";
import { http } from "../api/api";

const deleteCourse = async (id) => {
  await http.delete(`/courses/${id}`);
};

export default function useDeleteCourse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCourse,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["courses"] });
    },
  });
}