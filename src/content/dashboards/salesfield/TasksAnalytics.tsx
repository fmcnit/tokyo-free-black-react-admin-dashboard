import { useMemo, useRef, useState } from 'react';
import {
  Button,
  Box,
  Chip,
  Menu,
  MenuItem,
  Typography,
  ToggleButton,
  ToggleButtonGroup,
  useTheme
} from '@mui/material';
import ExpandMoreTwoToneIcon from '@mui/icons-material/ExpandMoreTwoTone';
import Chart from 'react-apexcharts';
import { SaleDetail } from 'src/models/sales';
import {
  CommercialPeriod
} from 'src/models/Campaings';
import { ApexOptions } from 'apexcharts';

type Props = {
  salesData: SaleDetail[];
  commercialPeriods: CommercialPeriod[];
  commercialPeriod: CommercialPeriod | null;
  setCommercialPeriod: (period: CommercialPeriod) => void;
};

function TasksAnalytics({
  salesData,
  commercialPeriods,
  commercialPeriod,
  setCommercialPeriod
}: Props) {

  const monthlyGoal = 6;

  const theme = useTheme();

  const actionRef1 = useRef<HTMLButtonElement>(null);

  const [openPeriod, setOpenMenuPeriod] = useState(false);
  const [viewMode, setViewMode] = useState<'fortnight' | 'full'>('full');

  // Agrupa as vendas pela data completa
  const salesByDay = useMemo(() => {
    if (!commercialPeriod) return {};

    return salesData.reduce<Record<string, number>>((acc, sale) => {
      const dateKey = sale.date_sale.slice(0, 10);

      if (
        dateKey >= commercialPeriod.start_date &&
        dateKey <= commercialPeriod.end_date
      ) {
        acc[dateKey] = (acc[dateKey] || 0) + 1;
      }

      return acc;
    }, {});
  }, [salesData, commercialPeriod]);

  // Gera todos os dias do período comercial
  const periodSales = useMemo(() => {
    if (!commercialPeriod) return [];

    let accumulated = 0;

    const [startYear, startMonth, startDay] = commercialPeriod.start_date
      .split('-')
      .map(Number);

    const [endYear, endMonth, endDay] = commercialPeriod.end_date
      .split('-')
      .map(Number);

    const start = Date.UTC(startYear, startMonth - 1, startDay);
    const end = Date.UTC(endYear, endMonth - 1, endDay);

    const commercialPeriodDays = Math.floor((end - start) / 86400000) + 1;

    const totalDays =
      viewMode === 'fortnight'
        ? Math.min(14, commercialPeriodDays)
        : commercialPeriodDays;

    return Array.from({ length: totalDays }, (_, index) => {
      const currentDate = new Date(start + index * 86400000);

      const year = currentDate.getUTCFullYear();
      const month = String(currentDate.getUTCMonth() + 1).padStart(2, '0');
      const day = String(currentDate.getUTCDate()).padStart(2, '0');

      const dateKey = `${year}-${month}-${day}`;

      accumulated += salesByDay[dateKey] || 0;

      return {
        x: `${day}/${month}`,
        y: accumulated
      };
    });
  }, [commercialPeriod, salesByDay, viewMode]);

  // Meta considerada por período comercial
  const goal = viewMode === 'fortnight' ? monthlyGoal / 2 : monthlyGoal;

  const totalSales = periodSales.length
    ? periodSales[periodSales.length - 1].y
    : 0;

  const statusMeta =
    totalSales < goal
      ? 'Abaixo da meta'
      : totalSales === goal
      ? 'Meta atingida'
      : 'Meta superada';

  const corStatus =
    totalSales < goal ? 'red' : totalSales === goal ? '#16a34a' : '#3b82f6';

  const options: ApexOptions = {
    chart: {
      type: 'line',
      toolbar: { show: false }
    },
    stroke: {
      curve: 'stepline',
      width: 6
    },
    colors: [corStatus],
    xaxis: {
      type: 'category',
      categories: periodSales.map((item) => item.x),
      labels: {
        style: {
          colors: 'white'
        }
      },
      title: {
        text: 'Dias do período comercial',
        style: {
          color: 'white'
        }
      }
    },
    yaxis: {
      min: 0,
      max: Math.max(goal, ...periodSales.map((item) => item.y)),
      tickAmount: Math.max(goal, ...periodSales.map((item) => item.y)),
      forceNiceScale: false,
      labels: {
        style: {
          colors: 'white'
        },
        formatter: (value) => Math.round(value).toString()
      },
      title: {
        text: 'Quantidade de vendas',
        style: {
          color: 'white'
        }
      }
    },
    tooltip: {
      enabled: true,
      theme: theme.palette.mode,
      x: {
        show: true,
        formatter: (value) => `Data: ${value}`
      },
      y: {
        formatter: (value) => `${value} ${value === 1 ? 'venda' : 'vendas'}`,
        title: {
          formatter: () => 'Acumulado:'
        }
      },
      marker: {
        show: true
      }
    },
    legend: {
      position: 'bottom'
    },
    annotations: {
      yaxis: [
        {
          y: goal,
          borderColor: '#16a34a',
          strokeDashArray: 5,
          label: {
            text: `Meta: ${goal} vendas`,
            style: {
              color: 'black',
              background: '#ffff'
            }
          }
        }
      ]
    }
  };

  const series = [
    {
      name: 'Vendas Totais',
      data: periodSales
    }
  ];

  return (
    <Box>
      <Box
        mb={2}
        display="flex"
        alignItems="center"
        justifyContent="space-between"
      >
        <Typography variant="h4">Análise de Vendas</Typography>
        <ToggleButtonGroup
          exclusive
          size="small"
          value={viewMode}
          onChange={(_, value) => {
            if (value !== null) {
              setViewMode(value);
            }
          }}
          sx={{
            bgcolor: 'action.hover',
            borderRadius: '20px',
            p: '3px',
            gap: '4px',

            '& .MuiToggleButtonGroup-grouped': {
              border: 0,
              borderRadius: '20px !important',
              margin: 0,
              px: 1.5,
              py: 0.4,
              minHeight: 26,
              fontSize: '11px',
              fontWeight: 500,
              textTransform: 'none',
              color: 'text.secondary',
              opacity: 0.65,

              '&.Mui-selected': {
                opacity: 1,
                bgcolor: 'background.paper',
                color: 'primary.main',
                fontWeight: 600,
                boxShadow: '0 1px 4px rgba(0,0,0,0.12)',

                '&:hover': {
                  bgcolor: 'background.paper'
                }
              },

              '&:hover': {
                opacity: 1,
                bgcolor: 'action.selected'
              }
            }
          }}
        >
          <ToggleButton value="fortnight">Quinzena</ToggleButton>

          <ToggleButton value="full">Mês todo</ToggleButton>
        </ToggleButtonGroup>

        <Button
          size="small"
          variant="contained"
          color="secondary"
          ref={actionRef1}
          onClick={() => setOpenMenuPeriod(true)}
          endIcon={<ExpandMoreTwoToneIcon fontSize="small" />}
          disabled={commercialPeriods.length === 0}
        >
          {commercialPeriod?.name || 'Carregando períodos...'}
        </Button>
      </Box>

      {commercialPeriod ? (
        <>
          <Chart
            options={options}
            series={series}
            type="line"
            height={350}
            width="100%"
          />

          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
          >
            <Chip
              label={`${statusMeta} - ${totalSales}/${goal} vendas`}
              sx={{
                backgroundColor: corStatus,
                color: '#fff',
                fontWeight: 'bold'
              }}
            />

            <Menu
              disableScrollLock
              anchorEl={actionRef1.current}
              onClose={() => setOpenMenuPeriod(false)}
              open={openPeriod}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right'
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right'
              }}
            >
              {commercialPeriods.map((item) => (
                <MenuItem
                  key={item.id}
                  selected={commercialPeriod.id === item.id}
                  onClick={() => {
                    setCommercialPeriod(item);
                    setOpenMenuPeriod(false);
                  }}
                >
                  {item.name}
                </MenuItem>
              ))}
            </Menu>
          </Box>
        </>
      ) : (
        <Typography color="text.secondary">
          Nenhum período comercial disponível.
        </Typography>
      )}
    </Box>
  );
}

export default TasksAnalytics;
