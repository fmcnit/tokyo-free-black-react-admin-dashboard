import { Autocomplete, Button, Container, LinearProgress, Snackbar, Stack, TextField } from "@mui/material";
import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate, useParams } from "react-router";;
import PageTitle from "src/components/PageTitle";
import PageTitleWrapper from "src/components/PageTitleWrapper";
import { PermissionsMidleware } from "src/middlewares/permissionMidleware";
import { Group } from "src/models/groups";
import { useRequests } from "src/utils/request";


const EditEmployees = () => {
    const [requestLoading, setRequestLoading] = useState(true);
    const [infoMessage, setInfoMessage] = useState('');
    const [groupsData, setGroupsData] = useState<Group[]>([]);
    const [groupsInput, setGroupsInput] = useState<Group[]>([]);
    const [nameInput, setNameInput] = useState('');
    const [emailInput, setEmailInput] = useState('');

    const navigate = useNavigate()

    const { id: employee_id } = useParams()
    
    const { getGroups, getOneEmployees, editEmployees } = useRequests()

    const handleGetGroups = async () => {
      const response = await getGroups()
    
      if(!response.detail){
        setGroupsData(response.data.groups);
      }

    }

    const handleGetEmployee = async () => {
      const response = await getOneEmployees(+employee_id);
      
      if (!response.detail) {
        setNameInput(response.data.name);
        setEmailInput(response.data.email);
        setGroupsData(response.data.groups)
      }
    };

    const handleEdit = async () =>{
        const [name, email] = [nameInput, emailInput]
        const groups = groupsInput.map((item) => item.id).join(',')

        if(!name || !email){
            setInfoMessage('Preencha todos os valores')
            return
        }

        setRequestLoading(true)
        const response = await editEmployees(+employee_id, { name, email, groups })
        
        setRequestLoading(false)

        if(response.detail){
            setInfoMessage(response.detail)
            return
        }
        navigate('/employees')
    }

    useEffect(() => {
      Promise.resolve([handleGetEmployee(), handleGetGroups()]).finally(() => {
        setRequestLoading(false);
      })
    },[]);

    return (
      <PermissionsMidleware codename="change_employee">
        <Helmet>
          <title>Adicionar Funcionário</title>
        </Helmet>

        {requestLoading && (
          <LinearProgress sx={{ height: 2 }} color="primary" />
        )}

        <PageTitleWrapper>
          <PageTitle
            heading="Edite um Funcionário"
            subHeading="Altere um funcionário do quadro da sua empresa"
          />
        </PageTitleWrapper>

        <Snackbar
          open={infoMessage != ''}
          onClose={() => setInfoMessage('')}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
          message={infoMessage}
        />

        <Container maxWidth="lg" sx={{
            background: 'rgb(140, 12, 12, 0.9)',
            padding: 3,
            borderRadius: 2
          }}>
          <Stack maxWidth={700} spacing={3}>
            <TextField
              fullWidth
              label="Nome *"
              value={nameInput}
              onChange={e => setNameInput(e.target.value)}
            />
            <TextField
              fullWidth
              label="Email *"
              value={emailInput}
              onChange={e => setEmailInput(e.target.value)}
            />

            {groupsData.length >= 0 &&
              <Autocomplete
                multiple
                options={groupsData}
                getOptionLabel={(option:Group)=> option.name}
                value={groupsData.filter((itemData) => groupsInput.some(item => item.id == itemData.id))}
                renderInput={(params)=>(
                  <TextField 
                    {...params}
                    label='Cargos do funcionário'
                    placeholder="Selecione"
                  />
                )} 
                onChange={(e, value:Group[])=> setGroupsInput(value)}
              />
            }

            <Button
              variant="outlined"
              sx={{ width: 90, mt: 3 }}
              onClick={requestLoading ? () => null : handleEdit}
              disabled={requestLoading}
            >
              Editar
            </Button>
          </Stack>
        </Container>
      </PermissionsMidleware>
    );
}

export default EditEmployees;
