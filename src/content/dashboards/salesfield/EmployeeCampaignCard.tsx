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
import { CampaignReward } from 'src/models/Campaings';
import { currency } from 'src/utils/formatCurrent';

type EmployeeCampaignPanelProps = {
  rewards: CampaignReward[];
};

const statusLabels = {
  active: 'Conquistada',
  cancelled: 'Cancelada'
};

function EmployeeCampaignPanel({ rewards }: EmployeeCampaignPanelProps) {
  const activeRewards = rewards.filter((reward) => reward.status === 'active');

  const totalRewards = activeRewards.reduce((total, reward) => {
    if (reward.reward_type !== 'money') {
      return total;
    }

    return total + Number(reward.final_amount || 0);
  }, 0);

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
              value={String(activeRewards.length)}
              icon={<EmojiEventsIcon />}
              color="#F59E0B"
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <StatCard
              title="Total ganho"
              value={currency(totalRewards)}
              icon={<MonetizationOnIcon />}
              color="#10B981"
            />
          </Grid>
        </Grid>

        <Divider sx={{ my: 3 }} />

        <Typography variant="h5" mb={2}>
          Histórico de campanhas
        </Typography>

        {rewards.length === 0 ? (
          <Typography color="text.secondary">
            Este funcionário ainda não possui campanhas.
          </Typography>
        ) : (
          <Stack spacing={2}>
            {rewards.map((reward) => (
              <Box
                key={reward.id}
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
                    {reward.campaign_name}
                  </Typography>

                  <Chip
                    size="small"
                    label={statusLabels[reward.status]}
                    color={reward.status === 'active' ? 'success' : 'default'}
                  />

                  {reward.reward_type === 'product' && (
                    <Typography variant="body2" color="text.secondary">
                      Produto: {reward.product_name}
                    </Typography>
                  )}

                  <Typography variant="caption" color="text.secondary">
                    Conquistada em:{' '}
                    {new Date(reward.achieved_at).toLocaleDateString('pt-BR')}
                  </Typography>
                </Box>

                {reward.reward_type === 'money' && (
                  <Typography
                    fontWeight="bold"
                    color={
                      reward.status === 'active'
                        ? 'success.main'
                        : 'text.secondary'
                    }
                  >
                    {currency(Number(reward.final_amount || 0))}
                  </Typography>
                )}

                {reward.reward_type === 'product' && (
                  <Chip label="Premiação em produto" color="info" />
                )}
              </Box>
            ))}
          </Stack>
        )}
      </CardContent>
    </Card>
  );
}

export default EmployeeCampaignPanel;
