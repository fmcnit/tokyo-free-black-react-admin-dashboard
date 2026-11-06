import { Button, Container, LinearProgress, Snackbar, Stack, TextField } from "@mui/material";
import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router";
import PageTitle from "src/components/PageTitle";
import PageTitleWrapper from "src/components/PageTitleWrapper";
import { PermissionsMidleware } from "src/middlewares/permissionMidleware";
import { useRequests } from "src/utils/request";


const AddEmployees = () => {
    const [requestLoading, setRequestLoading] = useState(false);
    const [infoMessage, setInfoMessage] = useState('');
    const [nameInput, setNameInput] = useState('');
    const [emailInput, setEmailInput] = useState('');
    const [passwordInput, setPasswordInput] = useState('');

    const navigate = useNavigate()

    const { addEmployees } = useRequests()

    const handleAdd = async () =>{
        const [name, email, password] = [nameInput, emailInput, passwordInput]

        if(!name || !email || !password){
            setInfoMessage('Preencha todos os valores')
            return
        }

        setRequestLoading(true)
        const response = await addEmployees({ name, email, password })
        setRequestLoading(false)

        if(response.detail){
            setInfoMessage(response.detail)
            return
        }
        navigate('/employees')
    }

    return (
      <PermissionsMidleware codename="add_employee">
        <Helmet>
          <title>Adicionar Funcionário</title>
        </Helmet>

        {requestLoading && (
          <LinearProgress sx={{ height: 2 }} color="primary" />
        )}
        <PageTitleWrapper>
          <PageTitle
            heading="Adicionar Funcionário"
            subHeading="Adicione funcionários ao quadro da sua empresa"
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
              label="Nome *"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
            />
            <TextField
              fullWidth
              label="Email *"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
            />
            <TextField
              fullWidth
              label="Password *"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
            />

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

export default AddEmployees;
