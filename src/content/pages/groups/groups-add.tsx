import { LinearProgress } from '@mui/material';
import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router';
import { PermissionsMidleware } from 'src/middlewares/permissionMidleware';
import { PermissionDetail } from 'src/models/permission';
import { useRequests } from 'src/utils/request';

const AddGroup = () => {
  const [requestLoading, setRequestLoading] = useState(true);
  const [infoMenssage, setInfoMessage] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [permissionsdata, setPermissionsData] = useState<PermissionDetail[]>(
    []
  );
  const [selectedPermissions, setSelectedPermissions] = useState<Number[]>([]);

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
    </PermissionsMidleware>
  );
};

export default AddGroup;
