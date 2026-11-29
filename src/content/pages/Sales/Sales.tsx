import { Container } from "@mui/material";
import { useEffect, useState } from "react"
import { Helmet } from "react-helmet-async";
import PageTitle from "src/components/PageTitle";
import PageTitleWrapper from "src/components/PageTitleWrapper";
import SalesTable from "src/components/SalesTable";
import { PermissionsMidleware } from "src/middlewares/permissionMidleware";
import { Sales } from "src/models/sales";
import { useRequests } from "src/utils/request";


const SalesPage = ()=>{
    const [requestLoading, setRequestLoading] = useState(true)
    const [employeeSales, setEmployeeSales] = useState<Sales[]>([]);
    
    const { getSales } = useRequests()

    const handleGetSales = async ()=>{
        const response = await getSales()

        setEmployeeSales(response.data.sales)
        setRequestLoading(false)
    }

    useEffect(()=>{
        handleGetSales()

    },[])

    return (
        <PermissionsMidleware codename="view_employee">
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
                />

            </Container>
        </PermissionsMidleware>
    )
}

export default SalesPage