import {
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  Stack,
  Typography
} from '@mui/material';

import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import StatCard from 'src/components/StatCard';
import { EmployeeCampaignRewardDetail, EmployeeDetail } from 'src/models/employee';
import { currency } from 'src/utils/formatCurrent';

const statusLabels = {
  pending: 'Pendente',
  approved: 'Aprovada',
  paid: 'Paga',
  canceled: 'Cancelada'
};



type EmployeeRewardsDetailProps = {
  total_rewards?: number;
  salesComissionAndInstallation?: number;
  // total_rewards_details: EmployeeCampaignRewardDetail[];
  // employee_details: EmployeeDetail;
};

function EmployeeAmountTotalCard({ total_rewards, salesComissionAndInstallation }: EmployeeRewardsDetailProps) {
  const totalComission = total_rewards + salesComissionAndInstallation;

  return (
    <Card variant="outlined" sx={{ mt: 2, maxHeight: 135 }}>
      <CardContent
        sx={{
          p: 1,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}
      >
        <Stack alignItems="left" spacing={1}>
          <Typography variant="h4">Comissão Aproximada</Typography>
        </Stack>
        <Divider orientation="vertical" flexItem sx={{ mx: 1 }} />
        <Grid container spacing={2}>
          <Grid item xs={3} md={4}>
            <StatCard
              title="Comissão Venda/Instalação"
              value={currency(salesComissionAndInstallation)}
              icon={<EmojiEventsIcon />}
              color="#F59E0B"
            />
          </Grid>

          <Grid item xs={3} md={4}>
            <StatCard
              icon={<MonetizationOnIcon />}
              title="Total Em Campanhas"
              value={currency(total_rewards)}
              
              color="#10B981"
            />
          </Grid>
          <Grid item xs={3} md={4}>
            <StatCard
              title="Total Comissão"
              value={currency(parseInt(totalComission.toFixed(2)))}
              icon={<MonetizationOnIcon />}
              color="#10B981"
            />
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}

export default EmployeeAmountTotalCard;