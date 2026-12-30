import { LinearProgress, Snackbar, Container, Stack, TextField, FormControl, InputLabel, Select, MenuItem, Button, Typography, Box, Card } from "@mui/material";
import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router";
import PageTitle from "src/components/PageTitle";
import PageTitleWrapper from "src/components/PageTitleWrapper";
import { PermissionsMidleware } from "src/middlewares/permissionMidleware";
import { useRequests } from "src/utils/request";

const AddCampaigns = () => {
  const { addCampaigns } = useRequests();

  const navigate = useNavigate();

  const [nameInput, setNameInput] = useState('');
  const [descriptionInput, setDescriptionInput] = useState('');
  const [startDateInput, setStartDateInput] = useState('');
  const [endDateInput, setEndDateInput] = useState('');
  const [rewardAmountInput, setRewardAmountInput] = useState('');
  const [min_quantityInput, setMin_quantityInput] = useState(0);
  const [min_quantity_rpInput, setMin_quantity_rpInput] = useState(0);
  const [statusInput, setStatusInput] = useState<'draft' | 'active' | 'finished' | 'canceled'>('draft');
  const [infoMessage, setInfoMessage] = useState('');
  const [requestLoading, setRequestLoading] = useState(false);
  

  const handleAddCampaigns = async () => {

    const [name, description, start_date, end_date, reward_amount, status, min_quantity, min_quantity_rp] = [nameInput, descriptionInput, startDateInput, endDateInput, rewardAmountInput, statusInput, min_quantityInput, min_quantity_rpInput];

    if(!name || !start_date || !end_date || !reward_amount || !status || !min_quantity || !min_quantity_rp){
      setInfoMessage('Preencha todos os valores');
      return;
    }
    const response = await addCampaigns({
      name,
      description: description || null,
      start_date,
      end_date,
      reward_amount,
      status,
      min_quantity: min_quantity,
      min_quantity_rp: min_quantity_rp
    });

    if(response.detail){
      setInfoMessage(response.detail);
      return;
    }
    navigate('/campaigns');
  };

  return (
    <PermissionsMidleware codename="view_sales">
      <Helmet>
        <title>Adicionar Campanhas</title>
      </Helmet>

      {requestLoading && <LinearProgress sx={{ height: 2 }} color="primary" />}
      <PageTitleWrapper>
        <PageTitle
          heading="Adicionar Campanhas"
          subHeading="Adicione Campanhas de Vendas para os funcionários da empresa"
        />
      </PageTitleWrapper>

      <Snackbar
        open={infoMessage != ''}
        onClose={() => setInfoMessage('')}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        message={infoMessage}
      />

      <Container
        maxWidth="lg"
        sx={{
          background: 'rgb(140, 12, 12, 0.9)',
          padding: 3,
          borderRadius: 2
        }}
      >
        <Stack maxWidth={700} spacing={3}>
          <TextField
            fullWidth
            label="Nome da Campanha *"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
          />
          <TextField
            fullWidth
            label="Inicio da Campanha *"
            value={startDateInput}
            onChange={(e) => setStartDateInput(e.target.value)}
            InputLabelProps={{ shrink: true }}
            type="date"
          />
          <TextField
            fullWidth
            label="Fim da Campanha *"
            value={endDateInput}
            onChange={(e) => setEndDateInput(e.target.value)}
            InputLabelProps={{ shrink: true }}
            type="date"
          />
          <TextField
            fullWidth
            label="Descrição da Campanha"
            value={descriptionInput}
            onChange={(e) => setDescriptionInput(e.target.value)}
            type="string"
          />
          <TextField
            fullWidth
            label="Valores *"
            value={rewardAmountInput}
            onChange={(e) => setRewardAmountInput(e.target.value)}
            InputLabelProps={{ shrink: true }}
            type="number"
          />
          <Card sx={{ padding: 2, marginTop: 3, marginBottom: 3 }}>
            <Typography variant="h6" component="h2" sx={{ marginBottom: 2 }}>
              Regras da Campanha
            </Typography>
            <Box>
              <TextField
                fullWidth
                label="Vendas Totais *"
                value={min_quantityInput}
                onChange={(e) => setMin_quantityInput(Number(e.target.value))}
                InputLabelProps={{ shrink: true }}
                type="number"
                sx={{ m: 0.5 }}
              />
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 2 }}>
              <TextField
                fullWidth
                label="Vendas RP *"
                value={min_quantity_rpInput}
                onChange={(e) => setMin_quantity_rpInput(Number(e.target.value))}
                type="number"
                sx={{ m: 0.5, width: '50%' }}
              />
              <Card sx={{ padding: 1, width: 200, height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f5f5f5', borderRadius: 1  }}>
                <Typography color="error" sx={{ m: 1 }}>
                  Quantidade de RP: {min_quantity_rpInput}
                </Typography>
                <Typography color="error" sx={{ m: 1 }}>
                  Quantidade de RE: {min_quantityInput - min_quantity_rpInput}
                </Typography>
              </Card>
            </Box>
          </Card>
          <FormControl fullWidth>
            <InputLabel id="Express">Status</InputLabel>
            <Select
              labelId="select-label-status"
              id="Express"
              value={statusInput}
              label="Status"
              onChange={(e) =>
                setStatusInput(
                  e.target.value as 'draft' | 'active' | 'finished' | 'canceled'
                )
              }
            >
              <MenuItem value={'active'}>Ativo</MenuItem>
              <MenuItem value={'draft'}>Propria</MenuItem>
              <MenuItem value={'finished'}>Finalizada</MenuItem>
              <MenuItem value={'canceled'}>Cancelado</MenuItem>
            </Select>
          </FormControl>
          {/* <FormControl fullWidth>
            <InputLabel id="employee">Funcionário</InputLabel>
            <Select
              labelId="select-label-employee"
              id="employee"
              value={employee_idInput}
              label="Funcionário"
              onChange={(e) =>
                setEmployee_idInput(e.target.value as unknown as number)
              }
              onOpen={() => {
                handleGetOptionsEmployees();
              }}
            >
              {employeesOptions.length > 0 &&
                employeesOptions.map((item) => (
                  <MenuItem key={item.id} value={item.id}>
                    {item.name}
                  </MenuItem>
                ))}
            </Select>
          </FormControl> */}

          <Button
            variant="outlined"
            sx={{ width: 90, mt: 3 }}
            onClick={requestLoading ? () => null : handleAddCampaigns}
            disabled={requestLoading}
          >
            Adicionar
          </Button>
        </Stack>
      </Container>
    </PermissionsMidleware>
  );
};

export default AddCampaigns;