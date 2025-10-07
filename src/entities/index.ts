export interface IUsers {

    id?: number|string
    fullName: string;
    img:string
    email:string
    address:string
    number:number|string
}

export  interface IInitialState{
    userData: IUsers[],
    IUserByID:IUsers|undefined,
}

export  interface IUserCreate {
      fullName: string;
    img:string
    email:string
    address:string
    number:number|string
}


export interface IDelete{
    id:number|undefined
}

export interface IUserUpdate {
   fullName: string;
    img:string
    email:string
    address:string
    number:number|string
}

export interface IUserUpdatePayload {
  data: IUserUpdate;
  id: string | number;
}



