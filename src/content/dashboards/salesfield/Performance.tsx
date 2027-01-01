import {
  Card,
  Box,
  CardContent,
  Typography,
  Avatar,
  useTheme,
  LinearProgress,
  styled
} from '@mui/material';
import AssignmentTurnedInTwoToneIcon from '@mui/icons-material/AssignmentTurnedInTwoTone';
import CancelPresentationTwoToneIcon from '@mui/icons-material/CancelPresentationTwoTone';
import { Sales } from 'src/models/sales';

const RootWrapper = styled(Card)(
  ({ theme }) => `
    background: ${theme.colors.gradients.green1};
    color: ${theme.colors.alpha.white[100]};
`
);

const AvatarSuccess = styled(Avatar)(
  ({ theme }) => `
      background-color: ${theme.colors.alpha.white[100]};
      color: ${theme.palette.success.contrastText};
      width: ${theme.spacing(8)};
      height: ${theme.spacing(8)};
      box-shadow: ${theme.colors.shadows.success};
`
);

const AvatarError = styled(Avatar)(
  ({ theme }) => `
      background-color: ${theme.colors.error.main};
      color: ${theme.palette.error.contrastText};
      width: ${theme.spacing(8)};
      height: ${theme.spacing(8)};
      box-shadow: ${theme.colors.shadows.error};
`
);

const TypographySecondary = styled(Typography)(
  ({ theme }) => `
      color: ${theme.colors.alpha.white[70]};
`
);

const LinearProgressWrapper = styled(LinearProgress)(
  ({ theme }) => `
        flex-grow: 1;
        margin-right: ${theme.spacing(1)};
        height: 10px;
        background-color: ${theme.colors.error.main};

        .MuiLinearProgress-barColorPrimary {
          background-color: ${theme.colors.alpha.white[100]};
          border-top-right-radius: ${theme.general.borderRadius};
          border-bottom-right-radius: ${theme.general.borderRadius};
        }
`
);

type PerformanceProps = {
  totalSales: Sales[];
  salesGoal: number;
};

function Performance({ totalSales, salesGoal }: PerformanceProps) {
  const theme = useTheme();

  const goalRp = 2; // Define a goal for the number of sales
  const salesRP = totalSales.filter((sale) => sale.type_sale === 'RP').length

  const salesPerformance =
    salesGoal > 0 ? Math.min((totalSales.length / salesGoal) * 100, 100) : 0;
  
  return (
    <RootWrapper
      sx={{
        p: 2,
        background: "#ffff",
      }}
    >
      <Typography
        variant="h3"
        sx={{
          px: 2,
          pb: 1,
          pt: 2,
          fontSize: `${theme.typography.pxToRem(23)}`,
          color: `${theme.colors.alpha.white[100]}`
        }}
      >
        Performance
      </Typography>
      <CardContent>
        <Box
          display="flex"
          sx={{
            px: 2,
            pb: 3
          }}
          alignItems="center"
        >
          {totalSales.length >= salesGoal ? (
            <AvatarSuccess
              sx={{
                mr: 2,
                backgroundColor: 'green'
              }}
              variant="rounded"
            >
              <AssignmentTurnedInTwoToneIcon fontSize="large" />
            </AvatarSuccess>
          ) : (
            <AvatarError
              sx={{
                mr: 2,
                backgroundColor: 'gray'
              }}
              variant="rounded"
            >
              <CancelPresentationTwoToneIcon fontSize="large" />
            </AvatarError>
          )}
          <Box>
            <Typography variant="h1">{totalSales.length}</Typography>
            <TypographySecondary variant="subtitle2" noWrap>
              Vendas Totais - Meta {salesGoal}
            </TypographySecondary>
          </Box>
        </Box>
        <Box
          display="flex"
          sx={{
            px: 2,
            pb: 3
          }}
          alignItems="center"
        >
          {salesRP >= goalRp ? (
            <AvatarSuccess
              sx={{
                mr: 2,
                backgroundColor: "green",
              }}
              variant="rounded"
            >
              <AssignmentTurnedInTwoToneIcon fontSize="large" />
            </AvatarSuccess>
          ) : (
            <AvatarError
              sx={{
                mr: 2,
                backgroundColor: "grey",
              }}
              variant="rounded"
            >
              <CancelPresentationTwoToneIcon fontSize="large" />
            </AvatarError>
          )}
          <Box>
            <Typography variant="h1">{salesRP}</Typography>
            <TypographySecondary variant="subtitle2" noWrap>
              Vendas RPs - Meta {goalRp}
            </TypographySecondary>
          </Box>
        </Box>
        <Box pt={3}>
          <LinearProgressWrapper
            value={salesPerformance}
            color="primary"
            variant="determinate"
          />
        </Box>
      </CardContent>
    </RootWrapper>
  );
}

export default Performance;
