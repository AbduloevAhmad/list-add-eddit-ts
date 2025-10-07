import type { Dispatch, SetStateAction } from "react"
import { useDispatch } from "react-redux"
import type { useAppDispatch } from "../store/store"
import { useForm } from "react-hook-form"
import type { IUserCreate } from "../entities"
import { creatUser } from "../api/api"

interface ICreatModalProps{
    IsCreatModal: boolean
    setCreatModal: Dispatch<SetStateAction<boolean>>
}

const CreatModal = ({IsCreatModal, setCreatModal}:ICreatModalProps) => {
     const dispatch: useAppDispatch = useDispatch();
    const { register, handleSubmit, reset, formState: {errors} } = useForm<IUserCreate>();

     const onSubmit = (data: IUserCreate) => {
        dispatch(creatUser(data));
        setCreatModal(false);
        reset();
    };
  return (
    <>
    {IsCreatModal &&(
          <div className="fixed inset-0 flex items-center justify-center text-white bg-gray-900 bg-opacity-50">
          <div className=" rounded-xl p-6 w-[400px] shadow-lg relative">
            <button
              onClick={() => setCreatModal(false)}
              className="absolute top-3 right-3 text-xl"
            >
              ❌
            </button>

            <h1 className="text-xl font-bold mb-4">Create Modal</h1>

            <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-3">
              <input
              {...register('img',{required:{value:true,message: 'put your Url Img'}})}
                type="url"
                placeholder="Put your Img URL"
                className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              {errors.img && <p className="text-red-500">{errors.img.message}</p>}
              <input
               {...register('fullName',{required:{value:true,message: 'put your Full Name'}})}
                type="text"
                placeholder="Put your FullName"
                className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              {errors.fullName && <p className="text-red-500">{errors.fullName.message}</p>}
              <input
               {...register('email',{required:{value:true,message: 'put your email'}})}
                type="text"
                placeholder="Put your email"
                className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              {errors.email && <p className="text-red-500">{errors.email.message}</p>}
              <input
               {...register('address',{required:{value:true,message: 'put your address'}})}
                type="text"
                placeholder="Put your address"
                className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              {errors.address && <p className="text-red-500">{errors.address.message}</p>}
               <input
               {...register('number',{required:{value:true,message: 'put your phone number'}})}
                type="text"
                placeholder="Put your Phone Number"
                className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              {errors.number && <p className="text-red-500">{errors.number.message}</p>}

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
  )
}

export default CreatModal