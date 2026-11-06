import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import { useState, useEffect } from "react";
import { Employee } from "src/models/employee";
import { useRequests } from "src/utils/request";

type Props = {
  selectedEmployee: number | '';
  setSelectedEmployee: (employee_id: number) => void
};

const SelectEmployee = ({selectedEmployee, setSelectedEmployee }: Props) =>{
    const [employeesData, setEmployeeData] = useState<Employee[]>([])

    const { getEmployees } = useRequests()

    const handleGetEmployees = async () => {
        const response = await getEmployees()

        if(!response.detail) setEmployeeData(response.data.employees)
    }

    useEffect(()=> {
        handleGetEmployees()
    },[])

    return (
        <FormControl fullWidth>
            <InputLabel>
                Selecione um Funcionário
            </InputLabel>
            <Select
                value={selectedEmployee}
                label='Selecione um funcionário'
                onChange={(e)=> setSelectedEmployee(+e.target.value)}
            >
                {employeesData.map((item)=>{
                    <MenuItem key={item.id} value={item.id}>{item.name} - {item.email}</MenuItem>
                })}
            </Select>
        </FormControl>
    )
}

export default SelectEmployee;