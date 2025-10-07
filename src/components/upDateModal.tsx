import { useDispatch, useSelector } from "react-redux";
import type { RootState, useAppDispatch } from "../store/store";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import type { IUserCreate } from "../entities";
import { getUserById, updateUser } from "../api/api";



interface IUpdateModalProps {
  updateModalOpen: boolean;
  setUpdateModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  id: string | number;
}

const UpdateModal = ({updateModalOpen, setUpdateModalOpen, id,}: IUpdateModalProps) => {
  const { IUserByID } = useSelector((state: RootState) => state.users);
  const dispatch: useAppDispatch = useDispatch();
  const { register, handleSubmit, reset, setValue } = useForm<IUserCreate>();

  const onSubmit = (data: IUserCreate) => {
    dispatch(updateUser({ data, id })); 
    setUpdateModalOpen(false);
    reset();
  };

  useEffect(() => {
    if (id) dispatch(getUserById(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (IUserByID) {
      setValue("img", IUserByID.img);
      setValue("fullName", IUserByID.fullName);
      setValue("email", IUserByID.email)
      setValue("address", IUserByID.address)
      setValue("number", IUserByID.number)

    }
  }, [IUserByID, setValue]);

  return (
    <>
      {updateModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center text-white bg-gray-900 bg-opacity-50">
          <div className=" rounded-xl p-6 w-[400px] shadow-lg relative">
            <button
              onClick={() => setUpdateModalOpen(false)}
              className="absolute top-3 right-3 text-xl"
            >
              ❌
            </button>

            <h1 className="text-xl font-bold mb-4">Update Modal</h1>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col gap-3"
            >
              <input
                {...register("img")}
                type="url"
                className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                {...register("fullName")}
                type="text"
                className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                {...register("email")}
                type="text"
                className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                {...register("address")}
                type="text"
                className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                {...register("number")}
                type="text"
                className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />

              <button
                type="submit"
                className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                ✅ Save
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default UpdateModal;
