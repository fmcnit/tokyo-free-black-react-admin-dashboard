import { DeleteTwoTone } from "@mui/icons-material";
import { Container, Card, TableContainer, Table, TableHead, TableRow, TableCell, TableBody, Typography, Tooltip, IconButton } from "@mui/material";
import { useNavigate } from "react-router";
import EditTwoToneIcon from '@mui/icons-material/EditTwoTone';
import { Sales } from "src/models/sales";
import { useAuth } from "src/utils/auth";
import { useRequests } from "src/utils/request";

type SalesTableProps = {
  employeeSales: Sales[];
};


const SalesTable = ({ employeeSales }: SalesTableProps) => {
    const { handlePermissionExists } = useAuth();

  const { deleteSales } = useRequests();

  const navigate = useNavigate();

  const handleEditSales = (id: number) => {
    navigate(`/sales/edit/${id}`);
  };

  const handleDeleteSales = async (id: number) => {
    await deleteSales(id);
    
  }
  console.log(employeeSales)

  return (
    <Container maxWidth="lg">
      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Tipo</TableCell>
                <TableCell>Data</TableCell>
                
              </TableRow>
            </TableHead>
            <TableBody>
              {employeeSales.map((sale) => (
                <TableRow hover key={sale.id}>
                  <TableCell>
                    <Typography fontWeight={'bold'} gutterBottom>
                      #{sale.id}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography fontWeight={'bold'} gutterBottom>
                      {sale.id}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography fontWeight={'bold'} gutterBottom>
                      {sale.date_sale}
                    </Typography>
                  </TableCell>

                  <TableCell align="right">
                    {handlePermissionExists('change_employee') && (
                      <Tooltip title="Editar Funcionário">
                        <IconButton>
                          <EditTwoToneIcon
                            onClick={() => handleEditSales(sale.id)}
                          />
                        </IconButton>
                      </Tooltip>
                    )}

                    {handlePermissionExists('delete_employee') && (
                      <Tooltip title="Demitir Funcionário" arrow>
                        <IconButton color="error" size="small">
                          <DeleteTwoTone
                            onClick={() => handleDeleteSales(sale.id)}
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
export default SalesTable;