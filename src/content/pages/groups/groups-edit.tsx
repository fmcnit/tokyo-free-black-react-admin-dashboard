import { Button, Container, LinearProgress, Snackbar, Stack, TextField } from '@mui/material';
import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate, useParams } from 'react-router';
import PageTitle from 'src/components/PageTitle';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import PermissionsList from 'src/components/PermissionsList';
import { PermissionsMidleware } from 'src/middlewares/permissionMidleware';
import { PermissionDetail } from 'src/models/permission';
import { useRequests } from 'src/utils/request';




const EditGroup = () => {
  const [requestLoading, setRequestLoading] = useState(true);
  const [infoMenssage, setInfoMessage] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [permissionsdata, setPermissionsData] = useState<PermissionDetail[]>([]);
  const [selectedPermissions, setSelectedPermissions] = useState<number[]>([]);

  const { id: group_id } = useParams()
  const navigate = useNavigate()
  
  const { getPermissions, getOneGroup, editGroup } = useRequests();

  const handleGetGroup = async () => {
    const response = await getOneGroup(+group_id)

    if(!response.detail) {
      setNameInput(response.data.group.name)
      setSelectedPermissions(response.data.group.permissions.map(item => item.id))
    }
  }

  const handleGetPermissions = async () => {
    const response = await getPermissions();

    if (!response.detail) {
      setPermissionsData(response.data.permissions);
    }
  }

  const handleEdit = async () => {
    const name = nameInput
    const permissions = selectedPermissions.join(',')

    if(!name) {
        setInfoMessage('Preencha todos os campos')
        return
    }

    setRequestLoading(true)
    const response = await editGroup(+group_id, { name , permissions })
    setRequestLoading(false)

    if (response.detail) {
        setInfoMessage(response.detail)
    } else {
        navigate('/groups')
    }


  }

  useEffect(() => {
    Promise.resolve([handleGetPermissions(), handleGetGroup()]).finally(() => {
      setRequestLoading(false);
    });
  }, []);

  return (
    <PermissionsMidleware codename="change_group">
      <Helmet>
        <title>Editar um cargo</title>
      </Helmet>
      {requestLoading && <LinearProgress sx={{ height: 2 }} color="primary" />}

        <PageTitleWrapper>
            <PageTitle
                heading='Editar cargo'
                subHeading='Edite um cargo e configure nome, permissões e etc'
            />
        </PageTitleWrapper>

        <Snackbar 
            open={infoMenssage != ''}
            onClose= {()=> setInfoMessage('')}
            anchorOrigin={{vertical: 'bottom', horizontal: 'center'}}
            message={infoMenssage}
        />
        
        <Container maxWidth="lg" sx={{
            background: 'rgb(140, 12, 12, 0.9)',
            padding: 3,
            borderRadius: 2
          }}>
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
                    onClick={requestLoading ? () => null : handleEdit}
                >
                    Editar
                </Button>
            </Stack>
        </Container>

    </PermissionsMidleware>
  );
};

export default EditGroup;
