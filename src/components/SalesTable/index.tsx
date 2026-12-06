import { DeleteTwoTone } from "@mui/icons-material";
import { Container, Card, TableContainer, Table, TableHead, TableRow, TableCell, TableBody, Typography, Tooltip, IconButton } from "@mui/material";
import { useNavigate } from "react-router";
import EditTwoToneIcon from '@mui/icons-material/EditTwoTone';
import { Sales } from "src/models/sales";
import { useAuth } from "src/utils/auth";
import { useRequests } from "src/utils/request";
import { useState } from "react";
import { Employee, EmployeeDetail } from "src/models/employee";

type SalesTableProps = {
  employeeSales: Sales[];
  employeesData?: Employee[];
  employee?: EmployeeDetail
  refreshList: () => void;
};


const SalesTable = ({ employeeSales, employeesData, employee }: SalesTableProps) => {
  

  const { handlePermissionExists } = useAuth();

  const { deleteSales, getEmployees } = useRequests();

  const navigate = useNavigate();

  const handleEditSales = (id: number) => {
    navigate(`/sales/edit/${id}`);
  };

  const handleDeleteSales = async (id: number) => {
    await deleteSales(id);
    
  }
  
  return (
    <Container maxWidth="lg">
      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Cliente</TableCell>
                <TableCell>Tipo</TableCell>
                <TableCell>Data</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {employeeSales.map((sale) => (
                <TableRow hover key={sale.id}>
                  <TableCell>
                    <Typography fontWeight={'bold'} gutterBottom>
                      #{sale.client}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography fontWeight={'bold'} gutterBottom>
                      {sale.type_sale === '1' ? 'RP' : 'RE'}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography fontWeight={'bold'} gutterBottom>
                      {sale.date_sale}
                    </Typography>
                  </TableCell>
                 

                  {/* <TableCell align="right">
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
                  </TableCell> */}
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