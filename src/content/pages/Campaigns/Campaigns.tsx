import { useEffect, useState } from 'react';
import { Container, LinearProgress, Snackbar } from '@mui/material';
import { Helmet } from 'react-helmet-async';

import PageTitle from 'src/components/PageTitle';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import CampaignTable from 'src/content/pages/Campaigns/components/CampaignTable';

import { PermissionsMidleware } from 'src/middlewares/permissionMidleware';
import { Campaigns } from 'src/models/Campaings';
import { useRequests } from 'src/utils/request';
import { useNavigate } from 'react-router-dom';

const CampaignPage = () => {
  const [campaigns, setCampaigns] = useState<Campaigns[]>([]);
  const [requestLoading, setRequestLoading] = useState(true);
  const [infoMessage, setInfoMessage] = useState('');

  const { getCampaigns } = useRequests();

  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;

    const handleGetCampaigns = async () => {
      setRequestLoading(true);

      try {
        const response = await getCampaigns();

        if (!isMounted) return;

        if (response.detail || !response.data) {
          setInfoMessage(
            response.detail || 'Não foi possível carregar as campanhas.'
          );
          return;
        }

        setCampaigns(response.data.campaigns ?? []);
      } catch (error) {
        console.error('Erro ao buscar campanhas:', error);

        if (isMounted) {
          setInfoMessage('Erro ao carregar campanhas.');
        }
      } finally {
        if (isMounted) {
          setRequestLoading(false);
        }
      }
    };

    handleGetCampaigns();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <PermissionsMidleware codename="view_campaign">
      <Helmet>
        <title>Campanhas</title>
      </Helmet>

      {requestLoading && <LinearProgress sx={{ height: 2 }} color="primary" />}

      <PageTitleWrapper>
        <PageTitle
          heading="Campanhas"
          subHeading="Consulte e gerencie as campanhas comerciais"
        />
      </PageTitleWrapper>

      <Snackbar
        open={infoMessage !== ''}
        onClose={() => setInfoMessage('')}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        message={infoMessage}
      />

      <Container maxWidth="xl">
        <CampaignTable
          campaigns={campaigns}
          onView={(id) => navigate(`campaigns/view`)}
          onEdit={(id) => navigate(`campaigns/edit/${id}`)}
        />
      </Container>
    </PermissionsMidleware>
  );
};

export default CampaignPage;
