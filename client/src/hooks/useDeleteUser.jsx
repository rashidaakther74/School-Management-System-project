import { useMutation, useQueryClient } from "@tanstack/react-query";
import useAxios from "./useAxios";
import toast from "react-hot-toast";

const useDeleteUser = () => {
  const { axiosSecure } = useAxios();
  const queryClient = useQueryClient();

  const {
    mutate: deleteUser,
    isPending: isDeleting,
    error,
  } = useMutation({
    mutationFn: async (id) => {
      const { data } = await axiosSecure.delete(`/user/delete/${id}`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["users"]);
      toast.success("User deleted successfully from DB and Clerk");
    },
    onError: (err) => {
      const message = err.response?.data?.message || "Failed to delete user";
      toast.error(message);
    },
  });

  return { deleteUser, isDeleting, error };
};

export default useDeleteUser;