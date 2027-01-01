import { useEffect, useState } from 'react';

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  FormControl,
  FormControlLabel,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Switch,
  TextField,
  Typography
} from '@mui/material';

import AddIcon from '@mui/icons-material/Add';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';

import {
  Campaigns,
  CampaignPayload,
  CampaignRulePayload,
  CampaignRewardType,
  CampaignStatus,
  CommercialPeriod
} from 'src/models/Campaings';

type CampaignFormProps = {
  mode: 'create' | 'edit' | 'view';
  campaign: Campaigns | null;
  periods: CommercialPeriod[];
  onSubmit: (data: CampaignPayload | Partial<CampaignPayload>) => void;
  onCancel: () => void;
};

const emptyRule = (): CampaignRulePayload => ({
  name: '',
  sales_required: 1,
  rp_required: 0,
  reward_amount: null,
  product_name: '',
  multiplier: null,
  accepts_multiplier: false,
  minimum_period_sales: 0
});

const CampaignForm = ({
  mode,
  campaign,
  periods,
  onSubmit,
  onCancel
}: CampaignFormProps) => {
  const [commercialPeriod, setCommercialPeriod] = useState<number | ''>('');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [periodType, setPeriodType] = useState<'custom' | 'monthly'>('custom');
  const [rewardType, setRewardType] = useState<CampaignRewardType>('money');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [status, setStatus] = useState<CampaignStatus>('draft');
  const [rules, setRules] = useState<CampaignRulePayload[]>([emptyRule()]);
  const [formError, setFormError] = useState('');

  const isView = mode === 'view';
  const isActive = campaign?.status === 'active';
  const isFinished = campaign?.status === 'finished';

  const readOnly = isView || isFinished;
  const restrictedEdit = isActive && mode === 'edit';

  const selectedPeriod = periods.find(
    (period) => period.id === commercialPeriod
  );

  useEffect(() => {
    if (!campaign) return;

    setCommercialPeriod(campaign.commercial_period);
    setName(campaign.name);
    setDescription(campaign.description ?? '');
    setPeriodType(campaign.period_type);
    setRewardType(campaign.reward_type);
    setStartDate(campaign.start_date);
    setEndDate(campaign.end_date);
    setStatus(campaign.status);

    setRules(
      campaign.rules.map((rule) => ({
        id: rule.id,
        name: rule.name,
        sales_required: rule.sales_required,
        rp_required: rule.rp_required,
        reward_amount: rule.reward_amount,
        product_name: rule.product_name ?? '',
        multiplier: rule.multiplier,
        accepts_multiplier: rule.accepts_multiplier,
        minimum_period_sales: rule.minimum_period_sales
      }))
    );
  }, [campaign]);

  const updateRule = (
    index: number,
    field: keyof CampaignRulePayload,
    value: string | number | boolean | null
  ) => {
    setRules((previous) =>
      previous.map((rule, ruleIndex) =>
        ruleIndex === index ? { ...rule, [field]: value } : rule
      )
    );
  };

  const addRule = () => {
    setRules((previous) => [...previous, emptyRule()]);
  };

  const removeRule = (index: number) => {
    setRules((previous) =>
      previous.filter((_, ruleIndex) => ruleIndex !== index)
    );
  };

  const handleRewardTypeChange = (newType: CampaignRewardType) => {
    setRewardType(newType);

    setRules((previous) =>
      previous.map((rule) => ({
        ...rule,
        reward_amount: null,
        product_name: '',
        multiplier: null,
        minimum_period_sales: 0,
        accepts_multiplier: false
      }))
    );
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError('');

    if (restrictedEdit) {
      if (!name.trim()) {
        setFormError('Informe o nome da campanha.');
        return;
      }

      onSubmit({
        name: name.trim(),
        description: description.trim() || null,
        status
      });

      return;
    }

    if (!commercialPeriod) {
      setFormError('Selecione um período comercial.');
      return;
    }

    if (!name.trim()) {
      setFormError('Informe o nome da campanha.');
      return;
    }

    if (!startDate || !endDate) {
      setFormError('Informe a vigência da campanha.');
      return;
    }

    if (startDate > endDate) {
      setFormError('A data final não pode ser anterior à inicial.');
      return;
    }

    if (
      selectedPeriod &&
      (startDate < selectedPeriod.start_date ||
        endDate > selectedPeriod.end_date)
    ) {
      setFormError(
        'As datas da campanha devem estar dentro do período comercial.'
      );
      return;
    }

    if (rules.length === 0) {
      setFormError('Adicione pelo menos uma regra.');
      return;
    }

    for (let index = 0; index < rules.length; index++) {
      const rule = rules[index];

      if (!rule.name.trim()) {
        setFormError(`Informe o nome da regra ${index + 1}.`);
        return;
      }

      if (rule.sales_required <= 0) {
        setFormError(
          `A regra ${index + 1} precisa exigir pelo menos uma venda.`
        );
        return;
      }

      if (rule.rp_required < 0 || rule.rp_required > rule.sales_required) {
        setFormError(
          `A quantidade de vendas RP da regra ${index + 1} é inválida.`
        );
        return;
      }

      if (rewardType === 'money') {
        if (!rule.reward_amount || Number(rule.reward_amount) <= 0) {
          setFormError(
            `Informe uma recompensa financeira válida na regra ${index + 1}.`
          );
          return;
        }
      }

      if (rewardType === 'product' && !rule.product_name.trim()) {
        setFormError(`Informe o produto da regra ${index + 1}.`);
        return;
      }

      if (rewardType === 'multiplier') {
        if (!rule.multiplier || Number(rule.multiplier) <= 0) {
          setFormError(
            `Informe um multiplicador válido na regra ${index + 1}.`
          );
          return;
        }

        if (rule.minimum_period_sales <= 0) {
          setFormError(
            `Informe o mínimo de vendas do período na regra ${index + 1}.`
          );
          return;
        }
      }
    }

    const formattedRules = rules.map((rule) => ({
      ...rule,
      name: rule.name.trim(),
      reward_amount: rewardType === 'money' ? rule.reward_amount : null,
      product_name: rewardType === 'product' ? rule.product_name.trim() : '',
      multiplier: rewardType === 'multiplier' ? rule.multiplier : null,
      minimum_period_sales:
        rewardType === 'multiplier' ? rule.minimum_period_sales : 0,
      accepts_multiplier:
        rewardType === 'money' ? rule.accepts_multiplier : false
    }));

    onSubmit({
      commercial_period: Number(commercialPeriod),
      name: name.trim(),
      description: description.trim() || null,
      period_type: periodType,
      reward_type: rewardType,
      start_date: startDate,
      end_date: endDate,
      status,
      rules: formattedRules
    });
  };

  const title =
    mode === 'create'
      ? 'Nova campanha'
      : mode === 'edit'
      ? 'Editar campanha'
      : 'Visualizar campanha';

  return (
    <Card>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <Stack spacing={3}>
            <Box>
              <Typography variant="h4" gutterBottom>
                {title}
              </Typography>

              <Typography color="text.secondary">
                Configure os dados, vigência e regras da campanha comercial.
              </Typography>
            </Box>

            {formError && <Alert severity="error">{formError}</Alert>}

            {/* Identificação */}
            <Box>
              <Typography variant="h6" gutterBottom>
                Identificação
              </Typography>

              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Nome da campanha"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    disabled={readOnly}
                    required
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <FormControl fullWidth disabled={readOnly}>
                    <InputLabel>Período comercial</InputLabel>

                    <Select
                      value={commercialPeriod}
                      label="Período comercial"
                      onChange={(event) =>
                        setCommercialPeriod(Number(event.target.value))
                      }
                    >
                      {periods.map((period) => (
                        <MenuItem key={period.id} value={period.id}>
                          {period.name} ({period.start_date} até{' '}
                          {period.end_date})
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    multiline
                    minRows={2}
                    label="Descrição"
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    disabled={readOnly || restrictedEdit}
                  />
                </Grid>
              </Grid>
            </Box>

            <Divider />

            {/* Vigência */}
            <Box>
              <Typography variant="h6" gutterBottom>
                Vigência e configuração
              </Typography>

              <Grid container spacing={2}>
                <Grid item xs={12} md={4}>
                  <FormControl fullWidth disabled={readOnly || restrictedEdit}>
                    <InputLabel>Tipo de período</InputLabel>

                    <Select
                      value={periodType}
                      label="Tipo de período"
                      onChange={(event) =>
                        setPeriodType(
                          event.target.value as 'custom' | 'monthly'
                        )
                      }
                    >
                      <MenuItem value="custom">Personalizado</MenuItem>
                      <MenuItem value="monthly">Mensal</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    type="date"
                    label="Data inicial"
                    value={startDate}
                    onChange={(event) => setStartDate(event.target.value)}
                    disabled={readOnly || restrictedEdit}
                    InputLabelProps={{ shrink: true }}
                    inputProps={{
                      min: selectedPeriod?.start_date,
                      max: selectedPeriod?.end_date
                    }}
                  />
                </Grid>

                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    type="date"
                    label="Data final"
                    value={endDate}
                    onChange={(event) => setEndDate(event.target.value)}
                    disabled={readOnly || restrictedEdit}
                    InputLabelProps={{ shrink: true }}
                    inputProps={{
                      min: startDate || selectedPeriod?.start_date,
                      max: selectedPeriod?.end_date
                    }}
                  />
                </Grid>
              </Grid>
            </Box>

            <Divider />

            {/* Tipo de recompensa */}
            <Box>
              <Typography variant="h6" gutterBottom>
                Tipo de recompensa
              </Typography>

              <FormControl fullWidth disabled={readOnly || restrictedEdit}>
                <InputLabel>Tipo de recompensa</InputLabel>

                <Select
                  value={rewardType}
                  label="Tipo de recompensa"
                  onChange={(event) =>
                    handleRewardTypeChange(
                      event.target.value as CampaignRewardType
                    )
                  }
                >
                  <MenuItem value="money">Financeira</MenuItem>
                  <MenuItem value="product">Produto</MenuItem>
                  <MenuItem value="multiplier">Multiplicador</MenuItem>
                </Select>
              </FormControl>
            </Box>

            {/* Regras */}
            <Box>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                mb={2}
              >
                <Typography variant="h6">Regras da campanha</Typography>

                {!readOnly && !restrictedEdit && (
                  <Button
                    startIcon={<AddIcon />}
                    onClick={addRule}
                    variant="outlined"
                  >
                    Adicionar regra
                  </Button>
                )}
              </Stack>

              <Stack spacing={2}>
                {rules.map((rule, index) => (
                  <Card key={rule.id ?? `new-${index}`} variant="outlined">
                    <CardContent>
                      <Stack spacing={2}>
                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          alignItems="center"
                        >
                          <Typography variant="subtitle1" fontWeight="bold">
                            Regra {index + 1}
                          </Typography>

                          {!readOnly && !restrictedEdit && !rule.id && (
                            <IconButton
                              color="error"
                              onClick={() => removeRule(index)}
                              disabled={rules.length === 1}
                            >
                              <DeleteOutlineIcon />
                            </IconButton>
                          )}
                        </Stack>

                        <Grid container spacing={2}>
                          <Grid item xs={12} md={6}>
                            <TextField
                              fullWidth
                              label="Nome da regra"
                              value={rule.name}
                              onChange={(event) =>
                                updateRule(index, 'name', event.target.value)
                              }
                              disabled={readOnly || restrictedEdit}
                              required
                            />
                          </Grid>

                          <Grid item xs={12} md={3}>
                            <TextField
                              fullWidth
                              type="number"
                              label="Vendas necessárias"
                              value={rule.sales_required}
                              onChange={(event) =>
                                updateRule(
                                  index,
                                  'sales_required',
                                  Number(event.target.value)
                                )
                              }
                              disabled={readOnly || restrictedEdit}
                              inputProps={{ min: 1 }}
                            />
                          </Grid>

                          <Grid item xs={12} md={3}>
                            <TextField
                              fullWidth
                              type="number"
                              label="Vendas RP necessárias"
                              value={rule.rp_required}
                              onChange={(event) =>
                                updateRule(
                                  index,
                                  'rp_required',
                                  Number(event.target.value)
                                )
                              }
                              disabled={readOnly || restrictedEdit}
                              inputProps={{
                                min: 0,
                                max: rule.sales_required
                              }}
                            />
                          </Grid>

                          {rewardType === 'money' && (
                            <>
                              <Grid item xs={12} md={6}>
                                <TextField
                                  fullWidth
                                  type="number"
                                  label="Valor da recompensa (R$)"
                                  value={rule.reward_amount ?? ''}
                                  onChange={(event) =>
                                    updateRule(
                                      index,
                                      'reward_amount',
                                      event.target.value
                                    )
                                  }
                                  disabled={readOnly || restrictedEdit}
                                  inputProps={{ min: 0, step: '0.01' }}
                                />
                              </Grid>

                              <Grid item xs={12} md={6}>
                                <FormControlLabel
                                  control={
                                    <Switch
                                      checked={rule.accepts_multiplier}
                                      onChange={(event) =>
                                        updateRule(
                                          index,
                                          'accepts_multiplier',
                                          event.target.checked
                                        )
                                      }
                                      disabled={readOnly || restrictedEdit}
                                    />
                                  }
                                  label="Aceita multiplicador"
                                />
                              </Grid>
                            </>
                          )}

                          {rewardType === 'product' && (
                            <Grid item xs={12}>
                              <TextField
                                fullWidth
                                label="Nome do produto"
                                value={rule.product_name}
                                onChange={(event) =>
                                  updateRule(
                                    index,
                                    'product_name',
                                    event.target.value
                                  )
                                }
                                disabled={readOnly || restrictedEdit}
                              />
                            </Grid>
                          )}

                          {rewardType === 'multiplier' && (
                            <>
                              <Grid item xs={12} md={6}>
                                <TextField
                                  fullWidth
                                  type="number"
                                  label="Multiplicador"
                                  value={rule.multiplier ?? ''}
                                  onChange={(event) =>
                                    updateRule(
                                      index,
                                      'multiplier',
                                      event.target.value
                                    )
                                  }
                                  disabled={readOnly || restrictedEdit}
                                  inputProps={{ min: 0, step: '0.01' }}
                                />
                              </Grid>

                              <Grid item xs={12} md={6}>
                                <TextField
                                  fullWidth
                                  type="number"
                                  label="Mínimo de vendas no período"
                                  value={rule.minimum_period_sales}
                                  onChange={(event) =>
                                    updateRule(
                                      index,
                                      'minimum_period_sales',
                                      Number(event.target.value)
                                    )
                                  }
                                  disabled={readOnly || restrictedEdit}
                                  inputProps={{ min: 1 }}
                                />
                              </Grid>
                            </>
                          )}
                        </Grid>
                      </Stack>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            </Box>

            <Divider />

            {/* Status */}
            <Box>
              <Typography variant="h6" gutterBottom>
                Status da campanha
              </Typography>

              <FormControl fullWidth disabled={readOnly}>
                <InputLabel>Status</InputLabel>

                <Select
                  value={status}
                  label="Status"
                  onChange={(event) =>
                    setStatus(event.target.value as CampaignStatus)
                  }
                >
                  <MenuItem value="draft">Rascunho</MenuItem>
                  <MenuItem value="active">Ativa</MenuItem>

                  {mode === 'edit' && campaign?.status === 'active' && (
                    <MenuItem value="finished">Finalizada</MenuItem>
                  )}
                </Select>
              </FormControl>
            </Box>

            {/* Ações */}
            <Stack direction="row" justifyContent="flex-end" spacing={2}>
              <Button variant="outlined" color="inherit" onClick={onCancel}>
                {readOnly ? 'Voltar' : 'Cancelar'}
              </Button>

              {!readOnly && (
                <Button type="submit" variant="contained">
                  {mode === 'create'
                    ? 'Cadastrar campanha'
                    : 'Salvar alterações'}
                </Button>
              )}
            </Stack>
          </Stack>
        </form>
      </CardContent>
    </Card>
  );
};

export default CampaignForm;
