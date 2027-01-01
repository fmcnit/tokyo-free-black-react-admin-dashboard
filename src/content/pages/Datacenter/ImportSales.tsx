import { useRef, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  Grid,
  Stack,
  Alert,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
} from "@mui/material";

import {
  CloudUpload,
  FileSpreadsheet,
  CheckCircle,
  AlertCircle,
  Trash2,
  RefreshCw,
} from "lucide-react";

import { useRequests} from "src/utils/request";

interface ImportError {
  row: number;
  contract: string;
  errors: string[];
}

interface ImportResult {
  total_records: number;
  created: number;
  updated: number;
  ignored: number;
  errors: ImportError[];
}

export default function ImportSales() {

  const inputRef = useRef<HTMLInputElement>(null);

  const { importSalesExcel } = useRequests();

  const [file, setFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);

  const [result, setResult] = useState<ImportResult | null>(null);

  const [error, setError] = useState("");

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {

    const selectedFile = event.target.files?.[0];

    if (!selectedFile) return;

    setResult(null);
    setError("");

    if (!selectedFile.name.toLowerCase().endsWith(".xlsx")) {
      setError("Selecione um arquivo Excel .xlsx");
      setFile(null);
      event.target.value = "";
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setError("O arquivo não pode ultrapassar 10 MB");
      setFile(null);
      event.target.value = "";
      return;
    }

    setFile(selectedFile);
  };

  const handleImport = async () => {

    if (!file) return;

    try {

      setLoading(true);
      setError("");
      setResult(null);

      const response = await importSalesExcel(file);

      if (response.data) {
        setResult(response.data);
      }

    } catch (err: any) {

      setError(
        err.response?.data?.error ||
        "Não foi possível importar a planilha."
      );

    } finally {

      setLoading(false);

    }
  };

  const handleReset = () => {

    setFile(null);
    setResult(null);
    setError("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const formatSize = (size: number) => {
    return (size / 1024 / 1024).toFixed(2) + " MB";
  };

  return (

    <Box sx={{ p: 3 }}>

      <Stack spacing={3}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Importação de vendas
          </Typography>

          <Typography color="text.secondary">
            Sincronize as vendas da sua empresa através de uma
            planilha Excel.
          </Typography>
        </Box>

        {/* UPLOAD */}

        <Card variant="outlined">

          <CardContent>

            <Stack spacing={3}>

              <Box>
                <Typography variant="h6" fontWeight={600}>
                  Enviar planilha
                </Typography>

                <Typography variant="body2" color="text.secondary">
                  Selecione a planilha semanal de vendas.
                </Typography>
              </Box>

              <Box
                onClick={() => !loading && inputRef.current?.click()}
                sx={{
                  border: "2px dashed",
                  borderColor: "divider",
                  borderRadius: 2,
                  p: 5,
                  textAlign: "center",
                  cursor: loading ? "not-allowed" : "pointer",
                  "&:hover": {
                    borderColor: "primary.main",
                    bgcolor: "action.hover",
                  },
                }}
              >

                <CloudUpload
                  size={48}
                  color="#1976d2"
                />

                <Typography fontWeight={600} mt={2}>
                  Clique para selecionar sua planilha
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  mt={1}
                >
                  Formato XLSX • Máximo de 10 MB
                </Typography>

                <input
                  ref={inputRef}
                  hidden
                  type="file"
                  accept=".xlsx"
                  onChange={handleFileChange}
                />

              </Box>

              {/* ARQUIVO SELECIONADO */}

              {file && (

                <Card variant="outlined">

                  <CardContent>

                    <Stack
                      direction="row"
                      alignItems="center"
                      spacing={2}
                    >

                      <FileSpreadsheet
                        size={36}
                        color="#2e7d32"
                      />

                      <Box flex={1}>
                        <Typography fontWeight={600}>
                          {file.name}
                        </Typography>

                        <Typography
                          variant="caption"
                          color="text.secondary"
                        >
                          {formatSize(file.size)}
                        </Typography>
                      </Box>

                      <IconButton
                        disabled={loading}
                        onClick={handleReset}
                      >
                        <Trash2 size={20} />
                      </IconButton>

                    </Stack>

                  </CardContent>

                </Card>

              )}

              {/* ERRO */}

              {error && (
                <Alert severity="error">
                  {error}
                </Alert>
              )}

              {/* PROGRESSO */}

              {loading && (
                <Box>
                  <Typography variant="body2" mb={1}>
                    Processando planilha...
                  </Typography>

                  <LinearProgress />
                </Box>
              )}

              {/* BOTÃO */}

              <Stack direction="row" spacing={2}>

                <Button
                  variant="contained"
                  startIcon={<CloudUpload size={18} />}
                  disabled={!file || loading}
                  onClick={handleImport}
                >
                  {loading ? "Importando..." : "Importar vendas"}
                </Button>

                {result && (
                  <Button
                    variant="outlined"
                    startIcon={<RefreshCw size={18} />}
                    onClick={handleReset}
                  >
                    Nova importação
                  </Button>
                )}

              </Stack>

            </Stack>

          </CardContent>

        </Card>

        {/* RESULTADO */}

        {result && (

          <Stack spacing={3}>

            <Alert
              severity={
                result.errors.length > 0
                  ? "warning"
                  : "success"
              }
              icon={<CheckCircle />}
            >
              Importação finalizada! Foram analisados{" "}
              {result.total_records} registros.
            </Alert>

            <Grid container spacing={2}>

              {[
                {
                  label: "Novas vendas",
                  value: result.created,
                  color: "success.main",
                },
                {
                  label: "Atualizadas",
                  value: result.updated,
                  color: "info.main",
                },
                {
                  label: "Ignoradas",
                  value: result.ignored,
                  color: "warning.main",
                },
                {
                  label: "Total analisado",
                  value: result.total_records,
                  color: "text.primary",
                },
              ].map((item) => (

                <Grid item xs={12} sm={6} md={3} key={item.label}>

                  <Card variant="outlined">
                    <CardContent>

                      <Typography
                        variant="h4"
                        fontWeight={700}
                        color={item.color}
                      >
                        {item.value}
                      </Typography>

                      <Typography color="text.secondary">
                        {item.label}
                      </Typography>

                    </CardContent>
                  </Card>

                </Grid>

              ))}

            </Grid>

            {/* ERROS DA PLANILHA */}

            {result.errors.length > 0 && (

              <Card variant="outlined">

                <CardContent>

                  <Stack spacing={2}>

                    <Stack
                      direction="row"
                      alignItems="center"
                      spacing={1}
                    >
                      <AlertCircle color="#ed6c02" />

                      <Typography variant="h6" fontWeight={600}>
                        Registros com problemas
                      </Typography>

                      <Chip
                        label={result.errors.length}
                        color="warning"
                        size="small"
                      />
                    </Stack>

                    <TableContainer component={Paper} variant="outlined">

                      <Table size="small">

                        <TableHead>
                          <TableRow>
                            <TableCell>Linha Excel</TableCell>
                            <TableCell>Contrato</TableCell>
                            <TableCell>Problemas encontrados</TableCell>
                          </TableRow>
                        </TableHead>

                        <TableBody>

                          {result.errors.map((item, index) => (

                            <TableRow key={`${item.row}-${index}`}>

                              <TableCell>
                                {item.row}
                              </TableCell>

                              <TableCell>
                                {item.contract || "-"}
                              </TableCell>

                              <TableCell>
                                <Stack spacing={0.5}>
                                  {item.errors.map((message, i) => (
                                    <Typography
                                      key={i}
                                      variant="body2"
                                      color="error.main"
                                    >
                                      • {message}
                                    </Typography>
                                  ))}
                                </Stack>
                              </TableCell>

                            </TableRow>

                          ))}

                        </TableBody>

                      </Table>

                    </TableContainer>

                  </Stack>

                </CardContent>

              </Card>

            )}

          </Stack>

        )}

      </Stack>

    </Box>
  );
}
