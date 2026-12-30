import {
  Box,
  OutlinedInput,
  styled,
  Container
} from '@mui/material';

import PageTitleWrapper from 'src/components/PageTitleWrapper';
import PageTitle from 'src/components/PageTitle';

const OutlinedInputWrapper = styled(OutlinedInput)(
  ({ theme }) => `
    background-color: ${theme.colors.alpha.white[100]};
    padding-right: ${theme.spacing(0.7)}
`
);


function SalesList( {children}: {children: React.ReactNode} ) {

  return (
    <Box>
        <PageTitleWrapper>
            <PageTitle 
                heading="Vendas"
                subHeading="Consulte todas as suas vendas"
            />
        </PageTitleWrapper>

        <Container maxWidth="xl">
            {children}
        </Container>
  </Box>         
  );
}

export default SalesList;
