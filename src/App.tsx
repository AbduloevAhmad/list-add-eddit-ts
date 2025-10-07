import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, useAppDispatch } from "./store/store";
import { deleteUser, getUser } from "./api/api";
import CreatModal from "./components/creatModal";
import VieModal from "./components/vieModal";
import UpdateModal from "./components/upDateModal";

const App = () => {
  const { userData } = useSelector((state: RootState) => state.users);
  const [IsCreatModal, setCreatModal] = useState(false);
  const [IsVieModal, setVieModal] = useState(false);
  const [updateModalOpen, setUpdateModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | number | undefined>();

  const dispatch: useAppDispatch = useDispatch();

  useEffect(() => {
    dispatch(getUser());
  }, [dispatch]);

  return (
    <div className="p-6 min-h-screen">
      <div className="max-w-10xl mx-auto bg-white p-4 rounded-lg shadow">
        <div className="flex justify-between mb-4">
          <input
            type="search"
            placeholder="Search..."
            className="border rounded p-2 w-1/2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={() => setCreatModal(true)}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            +ADD
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse border">
            <thead>
              <tr>
                <th className="py-2 px-4 border-b">Name</th>
                <th className="py-2 px-4 border-b">City</th>
                <th className="py-2 px-4 border-b">Number</th>
                <th className="py-2 px-4 border-b">Action</th>
              </tr>
            </thead>
            <tbody>
              {userData.map((ele) => (
                <tr key={ele.id} className="transition">
                  <td className="py-2 px-4 border-b flex items-center gap-3">
                    <img
                      src={ele.img}
                      className="w-12 h-12 rounded-full object-cover"
                      alt={ele.fullName}
                    />
                    <div>
                      <p className="font-bold">{ele.fullName}</p>
                      <p className="text-gray-500 text-sm">{ele.email}</p>
                    </div>
                  </td>
                  <td className="py-2 px-4 border-b">{ele.address}</td>
                  <td className="py-2 px-4 border-b">{ele.number}</td>
                  <td className="py-2 px-4 border-b ">
                    <button
                      onClick={() => {
                        setVieModal(true);
                        setSelectedId(ele.id)

                      }}
                      className="bg-blue-400 text-white px-3 py-1 rounded hover:bg-blue-500 mr-[20px]"
                    >
                      👁‍🗨
                    </button>

                    <button
                      onClick={() => {
                         setSelectedId(ele.id);
                        setUpdateModalOpen(true);
                      }}
                      className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500"
                    >
                      📝
                    </button>

                    <button
                      onClick={() => dispatch(deleteUser(ele.id))}
                      className="bg-red-500 text-white ml-[20px] px-3 py-1 rounded hover:bg-red-600"
                    >
                      🗑
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <CreatModal setCreatModal={setCreatModal} IsCreatModal={IsCreatModal} />

        {selectedId && (
          <VieModal
            setVieModal={setVieModal}
            IsVieModal={IsVieModal}
            id={selectedId} 
          />
        )}

        {selectedId && (
          <UpdateModal
            setUpdateModalOpen={setUpdateModalOpen}
            updateModalOpen={updateModalOpen}
            id={selectedId} 
          />
        )}
      </div>
    </div>
  );
};

export default App;
