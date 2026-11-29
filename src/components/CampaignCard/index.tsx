import {
  CardHeader,
  Box,
  Grid,
  Typography,
  Avatar,
  IconButton,
  Tooltip,
  AvatarGroup,
  LinearProgress,
  styled,
  useTheme
} from '@mui/material';
import MoreVertTwoToneIcon from '@mui/icons-material/MoreVertTwoTone';
import { Link as RouterLink } from 'react-router-dom';
import Text from 'src/components/Text';
import CalendarTodayTwoToneIcon from '@mui/icons-material/CalendarTodayTwoTone';
import StarTwoToneIcon from '@mui/icons-material/StarTwoTone';

const AvatarWrapperSuccess = styled(Avatar)(
  ({ theme }) => `
      background-color: ${theme.colors.success.lighter};
      color:  ${theme.colors.success.main};
`
);

const LinearProgressWrapper = styled(LinearProgress)(
  ({ theme }) => `
        flex-grow: 1;
        height: 10px;
        margin: ${theme.spacing(1, 0, 2)};
        
        &.MuiLinearProgress-root {
          background-color: ${theme.colors.alpha.black[10]};
        }
        
        .MuiLinearProgress-bar {
          border-radius: ${theme.general.borderRadiusXl};
        }
`
);

const CampaignCard = () => {
  const theme = useTheme();

  return (
    <Grid item xs={12} md={4}>
      <Box>
        <CardHeader
          sx={{
            px: 0,
            pt: 0
          }}
          avatar={
            <Avatar
              sx={{
                background: `${theme.colors.gradients.blue1}`
              }}
            >
              RP
            </Avatar>
          }
          action={
            <IconButton size="small" color="primary">
              <MoreVertTwoToneIcon />
            </IconButton>
          }
          title="Replace Placeholder Images"
          titleTypographyProps={{
            variant: 'h5',
            color: 'textPrimary'
          }}
        />
        <Box>
          <Typography variant="subtitle2" gutterBottom>
            Tasks done:{' '}
            <Text color="black">
              <b>4</b>
            </Text>
            <b> /4</b>
          </Typography>
          <LinearProgressWrapper
            value={80}
            color="primary"
            variant="determinate"
          />
        </Box>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <AvatarGroup>
            <Tooltip arrow title="View profile for Remy Sharp">
              <Avatar
                sx={{
                  width: 30,
                  height: 30
                }}
                component={RouterLink}
                to="#"
                alt="Remy Sharp"
                src="/static/images/avatars/4.jpg"
              />
            </Tooltip>
            <Tooltip arrow title="View profile for Travis Howard">
              <Avatar
                sx={{
                  width: 30,
                  height: 30
                }}
                component={RouterLink}
                to="#"
                alt="Travis Howard"
                src="/static/images/avatars/3.jpg"
              />
            </Tooltip>
            <Tooltip arrow title="View profile for Trevor Henderson">
              <Avatar
                sx={{
                  width: 30,
                  height: 30
                }}
                component={RouterLink}
                to="#"
                alt="Trevor Henderson"
                src="/static/images/avatars/1.jpg"
              />
            </Tooltip>
          </AvatarGroup>
          <Box>
            <Tooltip arrow title="View project calendar" placement="top">
              <IconButton
                size="small"
                color="secondary"
                sx={{
                  ml: 0.5
                }}
              >
                <CalendarTodayTwoToneIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip arrow title="Mark project as favourite" placement="top">
              <IconButton
                size="small"
                sx={{
                  color: `${theme.colors.warning.main}`,
                  ml: 0.5
                }}
              >
                <StarTwoToneIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
      </Box>
    </Grid>
  );
};

export default CampaignCard;
