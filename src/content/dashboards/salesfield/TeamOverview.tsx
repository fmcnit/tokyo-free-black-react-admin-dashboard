import {
  Box,
  Grid,
  Typography,
  LinearProgress,
  styled
} from '@mui/material';
import Text from 'src/components/Text';
import { Group } from 'src/models/groups';


const LinearProgressWrapper = styled(LinearProgress)(
  ({ theme }) => `
        flex-grow: 1;
        height: 10px;
        
        &.MuiLinearProgress-root {
          background-color: ${theme.colors.alpha.black[10]};
        }
        
        .MuiLinearProgress-bar {
          border-radius: ${theme.general.borderRadiusXl};
        }
`
);

type PropsTeam = {
  name: string;
  group: Group[]
  salesGoal: number;
  salesDone: number;
  children: React.ReactNode;
};

function TeamOverview( { name, group, salesGoal, salesDone, children }: PropsTeam ) {

  return (
    <Grid container spacing={4} justifyContent={"space-between"} >
      <Grid item  xs={12} md={4}>
        <Box>
          <Box display="flex" alignItems="center" pb={3}>
            <Box
              sx={{
                ml: 1.5
              }}
            >
              <Typography variant="h4" noWrap gutterBottom>
                {name}
              </Typography>
              <Typography variant="subtitle2" noWrap>
                {group.map((group) => group.name).join(', ')}
              </Typography>
            </Box>
          </Box>

          <Typography variant="subtitle2" gutterBottom>
            <Text color="black">{salesDone}</Text> de <Text color="black">{salesGoal}</Text>{' '}
            Vendas Feitas
          </Typography>
          <LinearProgressWrapper
            value={(salesDone / salesGoal) * 100 || 0}
            color="secondary"
            variant="determinate"
          />
          
        </Box>

      </Grid>
      <Grid pl={2} container xs={1} md={8}>
        {children}
    
        {salesDone < salesGoal && <Text color="black">Simulação de valores condicionado ao atingimento da meta</Text>}
      </Grid>
    </Grid>
  );
}

export default TeamOverview;
