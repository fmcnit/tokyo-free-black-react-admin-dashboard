import { useEffect, useRef, useState } from 'react';
import {
  Button,
  Box,
  Chip,
  Menu,
  MenuItem,
  Typography,
  styled,
  useTheme,
  ToggleButton,
  ToggleButtonGroup
} from '@mui/material';
import ExpandMoreTwoToneIcon from '@mui/icons-material/ExpandMoreTwoTone';
import Chart from 'react-apexcharts';
import { Sales } from 'src/models/sales';
import { ApexOptions } from 'apexcharts';

const DotPrimaryLight = styled('span')(
  ({ theme }) => `
    border-radius: 22px;
    background: ${theme.colors.primary.lighter};
    width: ${theme.spacing(1.5)};
    height: ${theme.spacing(1.5)};
    display: inline-block;
    margin-right: ${theme.spacing(0.5)};
`
);

const DotPrimary = styled('span')(
  ({ theme }) => `
    border-radius: 22px;
    background: ${theme.colors.primary.main};
    width: ${theme.spacing(1.5)};
    height: ${theme.spacing(1.5)};
    display: inline-block;
    margin-right: ${theme.spacing(0.5)};
`
);

type Props = {
  salesData: Sales[];
}

function TasksAnalytics( { salesData }: Props ) {
  const theme = useTheme();
  
  const monthlyGoal = 6;

  const periods = [
    {
      value: 'today',
      text: 'Primeira Quinzena',
    },
    // {
    //   value: 'yesterday',
    //   text: 'Segunda Quinzena'
    // },
    {
      value: 'last_month',
      text: 'Mes Atual',
    },
    // {
    //   value: 'last_year',
    //   text: 'Semana'
    // }
  ];
  
  const actionRef1 = useRef<any>(null);
  const [openPeriod, setOpenMenuPeriod] = useState<boolean>(false);
  const [period, setPeriod] = useState('Primeira Quinzena');


  const daysInPeriod = period === 'Mes Atual' ? 28 : 14;

  // Agrupa as vendas por dia
  const salesByDay = salesData.reduce<Record<number, number>>((acc, sale) => {
    const day = new Date(sale.date_sale).getDate();

    // Considera somente os dias do período selecionado
    if (day <= daysInPeriod) {
      acc[day] = (acc[day] || 0) + 1;
    }

    return acc;
  }, {});

  // Gera os dados acumulados
  const periodSales = (() => {
    let accumulated = 0;

    return Array.from({ length: daysInPeriod }, (_, index) => {
      const day = index + 1;

      accumulated += salesByDay[day] || 0;

      return {
        x: String(day).padStart(2, '0'),
        y: accumulated
      };
    });
  })();

  const goal = period === 'Mes Atual' ? monthlyGoal : monthlyGoal / 2;

  const totalVendas = periodSales.length
    ? periodSales[periodSales.length - 1].y
    : 0;

  const statusMeta =
    totalVendas < goal
      ? 'Abaixo da meta'
      : totalVendas === goal
      ? 'Meta atingida'
      : 'Meta superada';

  const corStatus =
    totalVendas < goal
      ? 'red'
      : totalVendas === goal
      ? '#16a34a'
      : '#3b82f6';

  const options: ApexOptions = {
    chart: {
      type: 'line',
      toolbar: { show: false }
    },
    stroke: {
      curve: 'smooth',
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
        text: 'Dias do mês',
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
      shared: true,
      intersect: false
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
        <Button
          size="small"
          variant="contained"
          color="secondary"
          ref={actionRef1}
          onClick={() => setOpenMenuPeriod(true)}
          endIcon={<ExpandMoreTwoToneIcon fontSize="small" />}
        >
          {period}
        </Button>
      </Box>

      <Chart
        options={options}
        series={series}
        type="line"
        height={350}
        width="100%"
      />
      <Box
        display="flex"
        alignItems={'center'}
        justifyContent={'space-between'}
      >
        <Chip
          label={`${statusMeta} - ${totalVendas}/${goal} vendas`}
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
          {periods.map((_period) => (
            <MenuItem
              key={_period.value}
              onClick={() => {
                setPeriod(_period.text);
                setOpenMenuPeriod(false);
              }}
            >
              {_period.text}
            </MenuItem>
          ))}
        </Menu>
      </Box>
    </Box>
  );
}

export default TasksAnalytics;
