import { User, UserStatus } from "../../../generated/prisma/client";
import { auth } from "../../lib/auth";

const register = async (payload: User & { password: string }) => {

    const {name, email, password} = payload 

    const data = await auth.api.signUpEmail({
        body: {
            name,
            email,
            password
        }
    })

    if(!data.user) {
        throw new Error("User not created")
    }

    return data
}

const login = async (payload: { email: string, password: string }) => {
    const { email, password } = payload

    const data = await auth.api.signInEmail({
        body: {
            email,
            password
        }
    })

    if(data.user.status === UserStatus.BLOCKED){
        throw new Error("User is blocked")
    }

    if(data.user.isDeleted || data.user.status === UserStatus.DELETED) {
        throw new Error("User is deleted")
    }

    return data
}


export const AuthService = {
    register,
    login
}