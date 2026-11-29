import { useRef, useState } from 'react';
import {
  Button,
  Card,
  Grid,
  Box,
  FormControl,
  CardActions,
  Typography,
  Avatar,
  Divider,
  Link,
  Rating,
  OutlinedInput,
  Chip,
  Tooltip,
  AvatarGroup,
  Pagination,
  InputAdornment,
  Menu,
  MenuItem,
  styled,
  useTheme,
  Container
} from '@mui/material';
import { formatDistance, subMonths, subDays } from 'date-fns';
import TodayTwoToneIcon from '@mui/icons-material/TodayTwoTone';
import { Link as RouterLink } from 'react-router-dom';
import SearchTwoToneIcon from '@mui/icons-material/SearchTwoTone';
import Text from 'src/components/Text';
import ExpandMoreTwoToneIcon from '@mui/icons-material/ExpandMoreTwoTone';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import PageTitle from 'src/components/PageTitle';
import SalesTable from 'src/components/SalesTable';
import { PermissionsMidleware } from 'src/middlewares/permissionMidleware';
import { Sales } from 'src/models/sales';

const OutlinedInputWrapper = styled(OutlinedInput)(
  ({ theme }) => `
    background-color: ${theme.colors.alpha.white[100]};
    padding-right: ${theme.spacing(0.7)}
`
);

type SalesListProps = {
  employeeSales: Sales[];
};


function SalesList( { employeeSales }: SalesListProps ) {

  return (
    <Box>
        <PageTitleWrapper>
            <PageTitle 
                heading="Vendas"
                subHeading="Consulte todas as suas vendas"
            />
        </PageTitleWrapper>

        <Container maxWidth="xl">
            <SalesTable employeeSales={employeeSales} />
        </Container>
  </Box>         
  );
}

export default SalesList;
