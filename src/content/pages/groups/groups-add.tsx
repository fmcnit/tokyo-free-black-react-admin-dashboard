import { Button, Container, LinearProgress, Snackbar, Stack, TextField } from '@mui/material';
import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router';
import PageTitle from 'src/components/PageTitle';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import PermissionsList from 'src/components/PermissionsList';
import { PermissionsMidleware } from 'src/middlewares/permissionMidleware';
import { PermissionDetail } from 'src/models/permission';
import { useRequests } from 'src/utils/request';




const AddGroup = () => {
  const [requestLoading, setRequestLoading] = useState(true);
  const [infoMenssage, setInfoMessage] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [permissionsdata, setPermissionsData] = useState<PermissionDetail[]>([]);
  const [selectedPermissions, setSelectedPermissions] = useState<number[]>([]);

  const { getPermissions, addGroup } = useRequests();

  const navigate = useNavigate()

  const handleGetPermissions = async () => {
    const response = await getPermissions();

    if (!response.detail) {
      setPermissionsData(response.data.permissions);
    }
  }

  const handleAdd = async () => {
    const name = nameInput
    const permissions = selectedPermissions.join(',')

    if(!name) {
        setInfoMessage('Preencha todos os campos')
        return
    }

    setRequestLoading(true)
    const response = await addGroup({ name , permissions })
    setRequestLoading(false)

    if (response.detail) {
        setInfoMessage(response.detail)
    } else {
        navigate('/groups')
    }


  }

  useEffect(() => {
    Promise.resolve(handleGetPermissions()).finally(() => {
      setRequestLoading(false);
    });
  }, []);

  return (
    <PermissionsMidleware codename="add_group">
      <Helmet>
        <title>Adicionar um cargo</title>
      </Helmet>
      {requestLoading && <LinearProgress sx={{ height: 2 }} color="primary" />}

        <PageTitleWrapper>
            <PageTitle
                heading='Adicionar cargo'
                subHeading='Adicione um cargo e defina nome, permissões e etc'
            />
        </PageTitleWrapper>

        <Snackbar 
            open={infoMenssage != ''}
            onClose= {()=> setInfoMessage('')}
            anchorOrigin={{vertical: 'bottom', horizontal: 'center'}}
            message={infoMenssage}
        />
        
        <Container maxWidth="lg">
            <Stack maxWidth={750} spacing={3}>
                <TextField
                    fullWidth
                    label="Nome *"
                    value={nameInput}
                    onChange={e => setNameInput(e.target.value)}
                />
            

                <PermissionsList
                    permissionsData={permissionsdata}
                    selectedPermissions={selectedPermissions}
                    setSelectedPermissions={setSelectedPermissions}
                />

                <Button
                    variant='outlined'
                    sx={{width: 90, my: 3}}
                    onClick={requestLoading ? () => null : handleAdd}
                >
                    Adicionar
                </Button>
            </Stack>
        </Container>

        

    </PermissionsMidleware>
  );
};

export default AddGroup;
