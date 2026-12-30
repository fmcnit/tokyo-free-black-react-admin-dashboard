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
  total_rewards: number;
  total_rewards_details: EmployeeCampaignRewardDetail[];
  employee_details: EmployeeDetail;
};

function EmployeeCampaignPanel({
  rewardsDetails
}: {
  rewardsDetails: EmployeeRewardsDetailProps;
}) {
  return (
    <Card variant="outlined" sx={{ my: 1 }}>
      <CardContent sx={{ p: 3 }}>
        <Stack direction="row" alignItems="center" spacing={1} mb={3}>
          <EmojiEventsIcon color="primary" />
          <Typography variant="h4">Campanhas e premiações</Typography>
        </Stack>

        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <StatCard
              title="Campanhas conquistadas"
              value={String(rewardsDetails.total_rewards_details.length)}
              icon={<EmojiEventsIcon />}
              color="#F59E0B"
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <StatCard
              title="Total ganho"
              value={currency(rewardsDetails.total_rewards)}
              icon={<MonetizationOnIcon />}
              color="#10B981"
            />
          </Grid>
        </Grid>

        <Divider sx={{ my: 3 }} />

        <Typography variant="h5" mb={2}>
          Histórico de campanhas
        </Typography>

        {!rewardsDetails?.total_rewards_details ||
        rewardsDetails.total_rewards_details.length === 0 ? (
          <Typography color="text.secondary">
            Este funcionário ainda não conquistou campanhas.
          </Typography>
        ) : (
          <Stack spacing={2}>
            {rewardsDetails.total_rewards_details.map((reward, index) => (
              <Box
                key={`${reward.campaign__name}-${index}`}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 2
                }}
              >
                <Box>
                  <Typography fontWeight="bold">
                    {reward.campaign__name}
                  </Typography>
                  <Chip size="small" label="Conquistada" color="success" />
                </Box>

                <Stack direction="row" alignItems="center" spacing={2}>
                  <Typography fontWeight="bold" color="success.main">
                    {currency(Number(reward.total_rewards))}
                  </Typography>

                  
                </Stack>
              </Box>
            ))}
          </Stack>
        )}
      </CardContent>
    </Card>
  );
}

export default EmployeeCampaignPanel;
