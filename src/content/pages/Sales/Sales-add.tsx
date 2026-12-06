import { Button, Container, FormControl, InputLabel, LinearProgress, MenuItem, Select, Snackbar, Stack, TextField } from "@mui/material";
import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router";
import PageTitle from "src/components/PageTitle";
import PageTitleWrapper from "src/components/PageTitleWrapper";
import { PermissionsMidleware } from "src/middlewares/permissionMidleware";
import { Employee } from "src/models/employee";
import { useRequests } from "src/utils/request";


const AddSales = () => {
    const [requestLoading, setRequestLoading] = useState(false);
    const [infoMessage, setInfoMessage] = useState('');
    const [clientInput, setClientInput] = useState('');
    const [directCommissionInput, setDirectCommissionInput] = useState(0);
    const [dateSaleInput, setDateSaleInput] = useState('');
    const [typeSaleInput, setTypeSaleInput] = useState('');
    const [amountInstallationInput, setAmountInstallationInput] = useState(0);
    const [employee_idInput, setEmployee_idInput] = useState(0);
    const [employeesOptions, setEmployeesOptions] = useState<Employee[]>([])

    const navigate = useNavigate()

    const { addSale, getEmployees } = useRequests()

    const handleAdd = async () =>{
        const [client, direct_commission, date_sale, type_sale, amount_installation, employee_id ] = [clientInput, directCommissionInput, dateSaleInput, typeSaleInput, amountInstallationInput, employee_idInput]

        if(!client || !direct_commission || !date_sale || !type_sale || !amount_installation || !employee_id){
            setInfoMessage('Preencha todos os valores')
            return
        }
        

        setRequestLoading(true)
        const response = await addSale({ client, direct_commission, date_sale, type_sale, amount_installation, employee_id })
        setRequestLoading(false)

        if(response.detail){
            setInfoMessage(response.detail)
            return
        }
        navigate('/sales')
    }

    const handleGetOptionsEmployees = async ()=>{
        const response = await getEmployees()
        if(!response.detail){
          setEmployeesOptions(response.data.employees)
        } 
    }

    return (
      <PermissionsMidleware codename="add_sales">
        <Helmet>
          <title>Adicionar Vendas</title>
        </Helmet>

        {requestLoading && (
          <LinearProgress sx={{ height: 2 }} color="primary" />
        )}
        <PageTitleWrapper>
          <PageTitle
            heading="Adicionar Vendas"
            subHeading="Adicione vendas ao sistema"
          />
        </PageTitleWrapper>

        <Snackbar
          open={infoMessage != ''}
          onClose={() => setInfoMessage('')}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
          message={infoMessage}
        />

        <Container maxWidth="lg">
          <Stack maxWidth={700} spacing={3}>
            <TextField
              fullWidth
              label="Cliente *"
              value={clientInput}
              onChange={(e) => setClientInput(e.target.value)}
            />
            <TextField
              fullWidth
              label="Valor da Venda *"
              value={directCommissionInput}
              onChange={(e) => setDirectCommissionInput((e.target.value) as unknown as number)}
              type="number"
            />
            <TextField
              fullWidth
              label="Data da Venda *"
              value={dateSaleInput}
              onChange={(e) => setDateSaleInput(e.target.value)}
              InputLabelProps={{ shrink: true }}
              type="date"
            />
            <FormControl fullWidth>
              <InputLabel id="rp">Tipo da Venda</InputLabel>
              <Select
                labelId="select-label-rp"
                id="rp"
                value={typeSaleInput}
                label="RP"
                onChange={(e) => setTypeSaleInput(e.target.value)}
              >
                <MenuItem value={1}>RP</MenuItem>
                <MenuItem value={2}>RE</MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth>
              <InputLabel id="Express">Instalação</InputLabel>
              <Select
                labelId="select-label-Express"
                id="Express"
                value={amountInstallationInput}
                label="Instalação"
                onChange={(e) =>
                      setAmountInstallationInput((e.target.value) as unknown as number)}
                  
              >
                <MenuItem value={100}>Express</MenuItem>
                <MenuItem value={80}>Propria</MenuItem>
                <MenuItem value={60}>Terceiros</MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth>
              <InputLabel id="employee">Funcionário</InputLabel>
              <Select
                labelId="select-label-employee"
                id="employee"
                value={employee_idInput}
                label="Funcionário"
                onChange={(e) => setEmployee_idInput((e.target.value) as unknown as number)}
                onOpen={()=>{handleGetOptionsEmployees()}}
              >
                
                {employeesOptions.length > 0 && employeesOptions.map((item) => (
                    <MenuItem key={item.id} value={item.id}>{item.name}</MenuItem>
                ))}
              
              </Select>
            </FormControl>

            <Button
              variant="outlined"
              sx={{ width: 90, mt: 3 }}
              onClick={requestLoading ? () => null : handleAdd}
              disabled={requestLoading}
            >
              Adicionar
            </Button>
          </Stack>
        </Container>
      </PermissionsMidleware>
    );
}

export default AddSales;
                