import { Box, Card, TextField, Typography } from "@mui/material";

const RulesCard = () => {
    
    return (
      <Card sx={{ padding: 2, marginTop: 3, marginBottom: 3 }}>
        <Typography variant="h6" component="h2" sx={{ marginBottom: 2 }}>
          Regras da Campanha
        </Typography>
        <Box sx={{ display: 'flex' }}>
          <TextField
            fullWidth
            label="Vendas Totais *"
            type="number"
            sx={{ m: 0.5 }}
          />
          <TextField
            fullWidth
            label="Vendas RP *"
            type="number"
            sx={{ m: 0.5 }}
          />
        </Box>
        <Box sx={{ display: 'flex' }}>
          <TextField
            fullWidth
            label="Vendas Totais *"
            type="number"
            sx={{ m: 0.5 }}
          />
          <TextField
            fullWidth
            label="Vendas RP *"
            type="number"
            sx={{ m: 0.5 }}
          />
        </Box>
      </Card>
    );
};

export default RulesCard;