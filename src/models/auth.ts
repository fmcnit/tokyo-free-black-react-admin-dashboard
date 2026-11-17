import { Permission } from "./permission"

export type User = {
    id: number
    name: string
    email: string
    password: string
    is_owner: boolean
}

export type UserEnterpriseDetail = {
    is_owner: boolean
    permissions: Permission[]

}

export type ApiGetUser = {
    user: User
    enterprise: UserEnterpriseDetail
}

export type ApiSignIn = {
    user: User
    enterprise: UserEnterpriseDetail
    refresh: string
    access: string
}