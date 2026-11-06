import { EditTwoTone } from '@mui/icons-material';
import {
  Card,
  Container,
  TableContainer,
  Table,
  TableBody,
  TableCell,
  TableRow,
  TableHead,
  Typography,
  Tooltip,
  IconButton
} from '@mui/material';

import EditTwoToneIcon from '@mui/icons-material/EditTwoTone'
import DeleteTwoToneIcon from '@mui/icons-material/DeleteTwoTone';
import { useTheme } from '@mui/material';
import { useNavigate } from 'react-router';
import { GroupDetail } from 'src/models/groups';
import { useAuth } from 'src/utils/auth';
import { useRequests } from 'src/utils/request';

type Props = {
  groupsList: GroupDetail[];
  refreshList: () => void;
};

const GroupsTable = ({ groupsList, refreshList }: Props) => {
  const { handlePermissionExists } = useAuth();

  const { deleteGroup } = useRequests();

  const theme = useTheme();
  const navigate = useNavigate();

  const handleEditGroup = (id: number)=>{
    navigate(`/groups/edit/${id}`)
  } 

  const handleDeleteGroup = async (id: number) => {
    await deleteGroup(id);

    refreshList();
  };

  return (
    <Container maxWidth="lg">
      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Nome</TableCell>
                <TableCell>Permissões</TableCell>
                <TableCell align="right">Ações</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {groupsList.map((group) => (
                <TableRow hover key={group.id}>
                  <TableCell>
                    <Typography fontWeight={'bold'} gutterBottom>
                      #{group.id}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography fontWeight={'bold'} gutterBottom>
                      {group.name}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography fontWeight={'bold'} gutterBottom>
                      {group.permissions.map((item) => (
                      <Typography key={item.id}>{item.codename}</Typography>
                      ))}
                    </Typography>
                  </TableCell>

                  <TableCell align="right">
                    {handlePermissionExists('change_group') && (
                      <Tooltip title="Editar Grupo">
                        <IconButton>
                          <EditTwoToneIcon
                            onClick={() => handleEditGroup(group.id)}
                          />
                        </IconButton>
                      </Tooltip>
                    )}

                    {handlePermissionExists('delete_group') && (
                      <Tooltip title="Deletar Grupo">
                        <IconButton
                          sx={{
                            '&:hover': {
                              background: theme.colors.primary.lighter
                            },
                            color: theme.palette.primary.main
                          }}
                          color="inherit"
                          size="small"
                        >
                          <DeleteTwoToneIcon
                            onClick={() => handleDeleteGroup(group.id)}
                          />
                        </IconButton>
                      </Tooltip>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </Container>
  );
};

export default GroupsTable;
