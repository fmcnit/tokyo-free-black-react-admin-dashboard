
import { Container, Card, TableContainer, Table, TableHead, TableRow, TableCell, TableBody, Typography, IconButton, Tooltip } from "@mui/material";
import EditTwoToneIcon from '@mui/icons-material/EditTwoTone';
import { useNavigate } from "react-router";
import { Sales } from "src/models/sales";
import { useAuth } from "src/utils/auth";
import { useRequests } from "src/utils/request";
import { Employee, EmployeeDetail } from "src/models/employee";
import { useDate } from "src/utils/formatData";
import { DeleteTwoTone } from "@mui/icons-material";

type SalesTableProps = {
  employeeSales: Sales[];
  
};

const SalesTable = ({ employeeSales }: SalesTableProps) => {


  // const handleEditSales = (id: number) => {
  //   navigate(`/sales/edit/${id}`);
  // };

  // const handleDeleteSales = async (id: number) => {
  //   await deleteSales(id);
  //   window.location.reload();
  // }

  const { formatDateSummary } = useDate();

  return (
    <Container maxWidth="lg">
      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Contrato</TableCell>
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
                      # {sale.contract}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography fontWeight={'bold'} gutterBottom>
                      {sale.client}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography fontWeight={'bold'} gutterBottom>
                      {sale.type_sale}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography fontWeight={'bold'} gutterBottom>
                      {formatDateSummary(sale.date_sale)}
                    </Typography>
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