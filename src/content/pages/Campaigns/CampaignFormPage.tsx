import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { Alert, Box, CircularProgress, Container } from '@mui/material';

import { useRequests } from 'src/utils/request';

import CampaignForm from 'src/content/pages/Campaigns/components/CampaignForm';

import {
  Campaigns,
  CommercialPeriod,
  ApiGetOneCampaign,
  ApiGetCommercialPeriods,
  CampaignPayload
} from 'src/models/Campaings';


type CampaignFormPageProps = {
  mode: 'create' | 'edit' | 'view';
};

const CampaignFormPage = ({ mode }: CampaignFormPageProps) => {
  const navigate = useNavigate();
  const { id } = useParams();

  const { getOneCampaign, getCommercialPeriods, addCampaign, updateCampaign } =
    useRequests();

  const [campaign, setCampaign] = useState<Campaigns | null>(null);
  const [periods, setPeriods] = useState<CommercialPeriod[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      setLoading(true);
      setError('');

      try {
        const periodsResponse = await getCommercialPeriods();

        if (periodsResponse.detail || !periodsResponse.data) {
          throw new Error(
            periodsResponse.detail || 'Erro ao carregar períodos comerciais.'
          );
        }

        if (!isMounted) return;

        setPeriods(
          (periodsResponse.data as ApiGetCommercialPeriods).commercial_periods
        );

        if (mode !== 'create') {
          if (!id || Number.isNaN(Number(id))) {
            throw new Error('Identificador da campanha inválido.');
          }

          const campaignResponse = await getOneCampaign(Number(id));

          if (campaignResponse.detail || !campaignResponse.data) {
            throw new Error(
              campaignResponse.detail || 'Erro ao carregar campanha.'
            );
          }

          if (!isMounted) return;

          setCampaign((campaignResponse.data as ApiGetOneCampaign).campaign);
        }
      } catch (err) {
        if (!isMounted) return;

        setError(
          err instanceof Error
            ? err.message
            : 'Não foi possível carregar os dados.'
        );
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadData();

    return () => {
      isMounted = false;
    };
  }, [id, mode]);

  const handleSubmit = async (
    data: CampaignPayload | Partial<CampaignPayload>
  ) => {
    try {
      const response =
        mode === 'create'
          ? await addCampaign(data as CampaignPayload)
          : await updateCampaign(Number(id), data);

      if (response.detail) {
        setError(response.detail);
        return;
      }

      navigate('/campaigns/view');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao salvar campanha.');
    }
  };

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight={300}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error && !campaign && mode !== 'create') {
    return (
      <Container sx={{ mt: 3 }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 3, mb: 4 }}>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <CampaignForm
        mode={mode}
        campaign={campaign}
        periods={periods}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/campaigns')}
      />
    </Container>
  );
};

export default CampaignFormPage;
