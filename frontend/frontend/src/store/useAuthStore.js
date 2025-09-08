import {create} from "zustand"

import { axiosInstance } from "../lib/axios"

export const useAuthStore = create((set)=>({
    authUser: null,
    isSigningUp:null,
    isLoggingIn: false,
    isUpdatingProfile:false,

    isCheckingAuth: true,
    checkAuth: async()=> {
        try {
            const res = await axiosInstance.get("http://localhost:5001/api/auth/check-page")
            set({authUser: res.data})
        }
        catch(error){
           console.log("Error in checkAuth:", error);
           set({ authUser: null})
        } finally{

            set ({isCheckingAuth: false})
        }
    }

}))

export default useAuthStore;