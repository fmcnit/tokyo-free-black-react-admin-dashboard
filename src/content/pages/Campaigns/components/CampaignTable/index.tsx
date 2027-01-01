import {
  Card,
  Chip,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography
} from '@mui/material';

import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';

import { Campaigns } from 'src/models/Campaings';
import { useDate } from 'src/utils/formatData';
import { PermissionsMidleware } from 'src/middlewares/permissionMidleware';

type CampaignTableProps = {
  campaigns: Campaigns[];
  onView: (id: number) => void;
  onEdit: (id: number) => void;
};

const statusLabels = {
  draft: 'Rascunho',
  active: 'Ativa',
  finished: 'Finalizada'
};

const rewardTypeLabels = {
  money: 'Financeira',
  product: 'Produto',
  multiplier: 'Multiplicador'
};

const periodTypeLabels = {
  custom: 'Personalizado',
  monthly: 'Mensal'
};

const CampaignTable = ({ campaigns, onView, onEdit }: CampaignTableProps) => {
  const { formatDateSummary } = useDate();

  return (
    <Card>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Campanha</TableCell>
              <TableCell>Tipo de recompensa</TableCell>
              <TableCell>Período</TableCell>
              <TableCell>Vigência</TableCell>
              <TableCell>Regras</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="center">Ações</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {campaigns.length > 0 ? (
              campaigns.map((campaign) => (
                <TableRow hover key={campaign.id}>
                  <TableCell>
                    <Typography fontWeight="bold">{campaign.name}</Typography>

                    {campaign.description && (
                      <Typography variant="caption" color="text.secondary">
                        {campaign.description}
                      </Typography>
                    )}
                  </TableCell>

                  <TableCell>
                    {rewardTypeLabels[campaign.reward_type]}
                  </TableCell>

                  <TableCell>
                    {periodTypeLabels[campaign.period_type]}
                  </TableCell>

                  <TableCell>
                    {formatDateSummary(campaign.start_date)}
                    {' até '}
                    {formatDateSummary(campaign.end_date)}
                  </TableCell>

                  <TableCell>{campaign.rules.length}</TableCell>

                  <TableCell>
                    <Chip
                      size="small"
                      label={statusLabels[campaign.status]}
                      color={
                        campaign.status === 'active'
                          ? 'success'
                          : campaign.status === 'finished'
                          ? 'default'
                          : 'warning'
                      }
                    />
                  </TableCell>

                  <TableCell align="center">
                    <Tooltip title="Visualizar campanha">
                      <IconButton
                        color="primary"
                        onClick={() => onView(campaign.id)}
                      >
                        <VisibilityOutlinedIcon />
                      </IconButton>
                    </Tooltip>

                    {campaign.status !== 'finished' && (
                      <PermissionsMidleware codename="change_campaign">
                        <Tooltip title="Editar campanha">
                          <IconButton
                            color="secondary"
                            onClick={() => onEdit(campaign.id)}
                          >
                            <EditOutlinedIcon />
                          </IconButton>
                        </Tooltip>
                      </PermissionsMidleware>
                    )}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  <Typography color="text.secondary" py={3}>
                    Nenhuma campanha cadastrada.
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Card>
  );
};

export default CampaignTable;
