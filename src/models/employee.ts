import { Group } from "./groups"
import { Sales } from "./sales"

export type Employee = {
    id: number 
    name: string
    email: string

}

export type EmployeeDetail = Employee & {
    groups: Group[]
    sales: Sales[]

}

export type ApiGetEmployees = {
    employees: Employee[]

}

export type ApiGetOneEmployee = EmployeeDetail