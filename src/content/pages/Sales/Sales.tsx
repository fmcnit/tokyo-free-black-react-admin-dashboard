import { Container } from "@mui/material";
import { useEffect, useState } from "react"
import { Helmet } from "react-helmet-async";
import PageTitle from "src/components/PageTitle";
import PageTitleWrapper from "src/components/PageTitleWrapper";
import SalesTable from "src/components/SalesTable";
import { PermissionsMidleware } from "src/middlewares/permissionMidleware";
import { Employee } from "src/models/employee";
import { Sales } from "src/models/sales";
import { useRequests } from "src/utils/request";


const SalesPage = ()=>{
    const [requestLoading, setRequestLoading] = useState(true)
    const [employeeSales, setEmployeeSales] = useState<Sales[]>([]);
    const [employeeData, setEmployeeData] = useState<Employee[]>([])

    const { getSales, getEmployees } = useRequests()

    const handleGetSales = async ()=>{
        const response = await getSales()
        if(response.detail){
            setRequestLoading(false)
            return
        }
        
        setEmployeeSales(response.data.sales)
        setRequestLoading(false)
    }

    const handleGetEmployees = async ()=>{
        const response = await getEmployees();
        if (response.detail) {
          setRequestLoading(false);
          return;
        }

        setEmployeeData(response.data.employees);
        setRequestLoading(false);
    }

    useEffect(()=>{
        handleGetSales()
        handleGetEmployees()

    },[])

    return (
        <PermissionsMidleware codename="view_sales">
            <Helmet>
                <title>Vendas</title>
            </Helmet>
            <PageTitleWrapper>
                <PageTitle 
                    heading="Vendas"
                    subHeading="Consulte todas as suas vendas"
                />
            </PageTitleWrapper>

            <Container maxWidth="xl">
                <SalesTable 
                    employeeSales={employeeSales}
                    employeesData={employeeData}
                    refreshList={handleGetSales}
                                    
                />

            </Container>
        </PermissionsMidleware>
    )
}

export default SalesPage