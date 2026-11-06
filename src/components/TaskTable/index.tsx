import { DeleteTwoTone } from '@mui/icons-material';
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

import EditTwoToneIcon from '@mui/icons-material/EditTwoTone';

import { useNavigate } from 'react-router';
import { useAuth } from 'src/utils/auth';
import { useRequests } from 'src/utils/request';
import { Task } from 'src/models/task';
import { useDate } from 'src/utils/formatData';

type Props = {
  taskList: Task[];
  refreshList: () => void;
};

const TaskTable = ({ taskList, refreshList }: Props) => {
  const { handlePermissionExists } = useAuth();
  const { deleteTask } = useRequests();
  const { formatApiDate } = useDate()

  const navigate = useNavigate();

  const handleEditTask = (id: number) => {
    navigate(`/tasks/edit/${id}`);
  };

  const handleDeleteTask = async (id: number) => {
    await deleteTask(id);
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
                <TableCell>Bonus</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Prazo</TableCell>
                <TableCell align="right">Ações</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {taskList.map((task) => (
                <TableRow hover key={task.id}>
                  <TableCell>
                    <Typography fontWeight={'bold'} gutterBottom>
                      #{task.id}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography fontWeight={'bold'} gutterBottom>
                      {task.title}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography fontWeight={'bold'} gutterBottom>
                      {task.due_date ? formatApiDate(task.due_date) : 'Sem Validade'}
                    </Typography>
                  </TableCell>

                  <TableCell align="right">
                    {handlePermissionExists('change_task') && (
                      <Tooltip title="Editar Bonus">
                        <IconButton>
                          <EditTwoToneIcon
                            onClick={() => handleEditTask(task.id)}
                          />
                        </IconButton>
                      </Tooltip>
                    )}

                    {handlePermissionExists('delete_task') && (
                      <Tooltip title="Excluir Bonus" arrow>
                        <IconButton color="error" size="small">
                          <DeleteTwoTone
                            onClick={() => handleDeleteTask(task.id)}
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
export default TaskTable;
