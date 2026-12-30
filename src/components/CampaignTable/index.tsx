import { DeleteTwoTone } from "@mui/icons-material";
import { Container, Card, TableContainer, Table, TableHead, TableRow, TableCell, TableBody, Typography, Tooltip, IconButton } from "@mui/material";
import EditTwoToneIcon from '@mui/icons-material/EditTwoTone';

import { useNavigate } from "react-router";
import { Campaigns } from "src/models/Campaings";
import { useAuth } from "src/utils/auth";
import { useDate } from "src/utils/formatData";
import { useRequests } from "src/utils/request";


interface CampaignProps {
    campaigns: Campaigns[];
    
}

const CampaignTable = ( { campaigns } : CampaignProps) => {
    const { handlePermissionExists } = useAuth();

    const { formatDateSummary } = useDate()

    const { deleteCampaigns } = useRequests();

    const navigate = useNavigate();

    const handleEditCampaign = (id: number) => {
        navigate(`/campaigns/edit/${id}`);
    };

    const handleDeleteCampaign = async (id: number) => {
        await deleteCampaigns(id);
        window.location.reload();
    }

    return (
      <Container maxWidth="lg">
        <Card>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Campanha</TableCell>
                  <TableCell>Valor</TableCell>
                  <TableCell>Total de Vendas/ RP</TableCell>
                  <TableCell>Periodo</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {campaigns.map((campaign) => (
                  <TableRow hover key={campaign.id}>
                    <TableCell>
                      <Typography fontWeight={'bold'} gutterBottom>
                        {campaign.name}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography fontWeight={'bold'} gutterBottom>
                        {campaign.reward_amount}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography fontWeight={'bold'} gutterBottom>
                        {campaign.min_quantity} sendo {campaign.min_quantity_rp} RP
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography fontWeight={'bold'} gutterBottom>
                        {formatDateSummary(campaign.start_date)} até{' '}
                        {formatDateSummary(campaign.end_date)}
                      </Typography>
                    </TableCell>
                    <TableCell align="right">
                      {handlePermissionExists('change_campaign') && (
                        <Tooltip title="Editar Campanha">
                          <IconButton>
                            <EditTwoToneIcon
                              onClick={() => handleEditCampaign(campaign.id)}
                            />
                          </IconButton>
                        </Tooltip>
                      )}

                      {handlePermissionExists('delete_campaign') && (
                        <Tooltip title="Deletar Campanha" arrow>
                          <IconButton color="error" size="small">
                            <DeleteTwoTone
                              onClick={() => handleDeleteCampaign(campaign.id)}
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
}

export default CampaignTable;