import { useEffect, type Dispatch, type SetStateAction } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, useAppDispatch } from "../store/store";
import { getUserById } from "../api/api";

interface IVieModal {
  IsVieModal: boolean;
  setVieModal: Dispatch<SetStateAction<boolean>>;
  id: string | number; 
}


const VieModal = ({ IsVieModal, setVieModal, id }: IVieModal) => {
  const dispatch: useAppDispatch= useDispatch();

  const { IUserByID } = useSelector((state: RootState) => state.users);

  useEffect(() => {
    if (id) {
      dispatch(getUserById(id));
    }
  }, [dispatch, id]);

  return (
    <>
      {IsVieModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded shadow-lg w-96">
            <button
              onClick={() => setVieModal(false)}
              className="mb-4 text-red-500 font-bold"
            >
              Close
            </button>

            <img
  src={IUserByID?.img}
  alt={IUserByID?.fullName}
  className="w-32 h-32 object-cover rounded-full mx-auto"
/>
<h1 className="text-xl font-bold text-center mt-4">
  {IUserByID?.fullName}
</h1>
<p className="text-center">{IUserByID?.email}</p>
<p className="text-center">{IUserByID?.address}</p>
<p className="text-center">{IUserByID?.number}</p>

          </div>
        </div>
      )}
    </>
  );
};

export default VieModal;
