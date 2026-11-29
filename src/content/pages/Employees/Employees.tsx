import { Container } from "@mui/material";
import { useEffect, useState } from "react"
import { Helmet } from "react-helmet-async";
import EmployeesTable from "src/components/EmployeesTable";
import PageTitle from "src/components/PageTitle";
import PageTitleWrapper from "src/components/PageTitleWrapper";
import { PermissionsMidleware } from "src/middlewares/permissionMidleware";
import { Employee } from "src/models/employee";
import { useRequests } from "src/utils/request";


const Employees = ()=>{
    const [requestLoading, setRequestLoading] = useState(true)
    const [employeeData, setEmployeeData] = useState<Employee[]>([]);
    console.log(employeeData)
    const { getEmployees } = useRequests()

    const handleGetEmployees = async ()=>{
        const response = await getEmployees()

        setEmployeeData(response.data.employees)
        setRequestLoading(false)
    }

    useEffect(()=>{
        handleGetEmployees()

    },[])

    return (
        <PermissionsMidleware codename="view_employee">
            <Helmet>
                <title>Funcionários</title>
            </Helmet>
            <PageTitleWrapper>
                <PageTitle 
                    heading="Funcionários"
                    subHeading="Consulte todos os funcionários da empresa e suas ações"
                />
            </PageTitleWrapper>

            <Container maxWidth="xl">
                <EmployeesTable 
                    employeesList={employeeData}
                    refreshList={handleGetEmployees}
                />

            </Container>
        </PermissionsMidleware>
    )
}

export default Employees