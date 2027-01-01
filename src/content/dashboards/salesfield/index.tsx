import { ChangeEvent, useEffect, useState, useMemo } from 'react';
import { useRequests } from 'src/utils/request';
import { useParams } from 'react-router';

import { Helmet } from 'react-helmet-async';

import PageHeader from './PageHeader';
import Footer from 'src/components/Footer';
import {
  Grid,
  Tab,
  Tabs,
  Divider,
  Container,
  Card,
  Box,
  useTheme,
  styled,
  CircularProgress,
  Typography
} from '@mui/material';
import PageTitleWrapper from 'src/components/PageTitleWrapper';

import TeamOverview from './TeamOverview';
import TasksAnalytics from './TasksAnalytics';
import Performance from './Performance';
import Projects from './Projects';
import Profile from './Profile';

import SalesList from './SalesList';
import SalesTable from 'src/components/SalesTable';

import EmployeeAmountTotalCard from 'src/components/EmployeeAmountTotalCard';
import EmployeeCampaignPanel from './EmployeeCampaignCard';

import { CampaignReward, CommercialPeriod } from 'src/models/Campaings';
import { EmployeeDetail } from 'src/models/employee';

const TabsContainerWrapper = styled(Box)(
  ({ theme }) => `
      padding: 0 ${theme.spacing(2)};
      position: relative;
      bottom: -1px;

      .MuiTabs-root {
        height: 44px;
        min-height: 44px;
      }

      .MuiTabs-scrollableX {
        overflow-x: auto !important;
      }

      .MuiTabs-indicator {
          min-height: 4px;
          height: 4px;
          box-shadow: none;
          bottom: -4px;
          background: none;
          border: 0;

          &:after {
            position: absolute;
            left: 50%;
            width: 28px;
            content: ' ';
            margin-left: -14px;
            background: ${theme.colors.primary.main};
            border-radius: inherit;
            height: 100%;
          }
      }

      .MuiTab-root {
          &.MuiButtonBase-root {
              height: 44px;
              min-height: 44px;
              background: ${theme.colors.alpha.white[50]};
              border: 1px solid ${theme.colors.alpha.black[10]};
              border-bottom: 0;
              position: relative;
              margin-right: ${theme.spacing(1)};
              font-size: ${theme.typography.pxToRem(14)};
              color: ${theme.colors.alpha.black[80]};
              border-bottom-left-radius: 0;
              border-bottom-right-radius: 0;

              .MuiTouchRipple-root {
                opacity: .1;
              }

              &:after {
                position: absolute;
                left: 0;
                right: 0;
                width: 100%;
                bottom: 0;
                height: 1px;
                content: '';
                background: ${theme.colors.alpha.black[10]};
              }

              &:hover {
                color: ${theme.colors.alpha.black[100]};
              }
          }

          &.Mui-selected {
              color: ${theme.colors.alpha.black[100]};
              background: ${theme.colors.alpha.white[100]};
              border-bottom-color: ${theme.colors.alpha.white[100]};

              &:after {
                height: 0;
              }
          }
      }
  `
);


function SalesField() {
  const theme = useTheme();

  const { id: userId } = useParams();

  const salesGoal = 6; // Define a goal for the number of sales

  const [currentTab, setCurrentTab] = useState<string>('analytics');
  const [loadingEmployee, setLoadingEmployee] = useState(true);

  const [employee, setEmployee] = useState<EmployeeDetail | null>(null);
  const [employeeRewards, setEmployeeRewards] = useState<CampaignReward[]>([]);

  const [commercialPeriods, setCommercialPeriods] = useState<
    CommercialPeriod[]
  >([]);

  const [commercialPeriod, setCommercialPeriod] =
    useState<CommercialPeriod | null>(null);

  const [loadingPeriods, setLoadingPeriods] = useState(true);
  
  const employeeSales = useMemo(() => employee?.sales ?? [], [employee]);

  const { getEmployeeByUserId, getEmployeeCampaignRewards, getCommercialPeriods } = useRequests();

  const finishedSales = useMemo(
      () => employeeSales.filter((sale) => sale.status === 'finished'),
      [employeeSales]
    );
  
  const periodSales = useMemo(() => {
    if (!commercialPeriod) return [];

    return finishedSales.filter((sale) => {
      const date = sale.date_sale.slice(0, 10);

      return (
        date >= commercialPeriod.start_date && date <= commercialPeriod.end_date
      );
    });
  }, [finishedSales, commercialPeriod]);

  // Recompensas vinculadas ao período comercial selecionado
  const periodRewards = useMemo(() => {
    if (!commercialPeriod) return [];

    return employeeRewards.filter(
      (reward) => reward.commercial_period === commercialPeriod.id
    );
  }, [employeeRewards, commercialPeriod]);

  // Get Employee data based on userId from the URL
  useEffect(() => {
    let isMounted = true;

    const loadEmployeeData = async () => {
      setLoadingEmployee(true);
      setEmployee(null);
      setEmployeeRewards([]);

      if (!userId) {
        setLoadingEmployee(false);
        return;
      }

      try {
        const employeeResponse = await getEmployeeByUserId(Number(userId));

        if (!isMounted) return;

        if (employeeResponse.detail || !employeeResponse.data) {
          return;
        }

        const employeeData = employeeResponse.data;

        setEmployee(employeeData);

        const rewardsResponse = await getEmployeeCampaignRewards(
          employeeData.id
        );

        if (!isMounted) return;

        if (!rewardsResponse.detail && rewardsResponse.data) {
          setEmployeeRewards(rewardsResponse.data.rewards ?? []);
        }
      } catch (error) {
        console.error('Erro ao carregar dados do funcionário:', error);
      } finally {
        if (isMounted) {
          setLoadingEmployee(false);
        }
      }
    };

    loadEmployeeData();

    return () => {
      isMounted = false;
    };
  }, [userId]);

  // PeriodsCommercials
  useEffect(() => {
    let isMounted = true;

    const loadCommercialPeriods = async () => {
      setLoadingPeriods(true);

      try {
        const response = await getCommercialPeriods();

        if (!isMounted) return;

        if (response.detail || !response.data) {
          return;
        }

        const periods = [...response.data.commercial_periods].sort((a, b) =>
          a.start_date.localeCompare(b.start_date)
        );

        setCommercialPeriods(periods);

        if (!periods.length) {
          setCommercialPeriod(null);
          return;
        }

        const now = new Date();

        const today = [
          now.getFullYear(),
          String(now.getMonth() + 1).padStart(2, '0'),
          String(now.getDate()).padStart(2, '0')
        ].join('-');

        const currentPeriod = periods.find(
          (period) => period.start_date <= today && period.end_date >= today
        );

        setCommercialPeriod(currentPeriod ?? periods[periods.length - 1]);
      } catch (error) {
        console.error('Erro ao carregar períodos comerciais:', error);
      } finally {
        if (isMounted) {
          setLoadingPeriods(false);
        }
      }
    };

    loadCommercialPeriods();

    return () => {
      isMounted = false;
    };
  }, [getCommercialPeriods]);

  const tabs = [
    { value: 'analytics', label: 'Analise de Comissão' },
    { value: 'taskSearch', label: 'Lista de Vendas' }
  ];

  const handleTabsChange = (_event: ChangeEvent<{}>, value: string): void => {
    setCurrentTab(value);
  };

  // Calculate total commission and installation from employeeSales
  const salesComissionAndInstallation = useMemo(() => {
    return periodSales.reduce(
      (total, sale) =>
        total +
        Number(sale.commission_amount || 0) +
        Number(sale.amount_installation || 0),
      0
    );
  }, [periodSales]);


  // Calculate total rewards from periodRewards
  const totalRewards = useMemo(() => {
    return periodRewards.reduce((total, reward) => {
      if (reward.status !== 'active' || reward.reward_type !== 'money') {
        return total;
      }

      return total + Number(reward.final_amount || 0);
    }, 0);
  }, [periodRewards]);


  return (
    <>
      <Helmet>
        <title>Especialista Dashboard</title>
      </Helmet>
      <PageTitleWrapper>
        <PageHeader
          name={employee?.name || 'Funcionário não encontrado'}
          email={employee?.email || 'Email não encontrado'}
          registration={employee?.registration || 'Registro não encontrado'}
        />
      </PageTitleWrapper>
      <Container maxWidth="lg">
        <TabsContainerWrapper>
          <Tabs
            onChange={handleTabsChange}
            value={currentTab}
            variant="scrollable"
            scrollButtons="auto"
            textColor="primary"
            indicatorColor="primary"
          >
            {tabs.map((tab) => (
              <Tab key={tab.value} label={tab.label} value={tab.value} />
            ))}
          </Tabs>
        </TabsContainerWrapper>
        <Card variant="outlined">
          <Grid
            container
            direction="row"
            justifyContent="center"
            alignItems="stretch"
            spacing={0}
          >
            {currentTab === 'analytics' && (
              <>
                <Grid item xs={12}>
                  <Box p={4}>
                    {loadingEmployee || loadingPeriods ? (
                      <Box display="flex" justifyContent="center" py={4}>
                        <CircularProgress />
                      </Box>
                    ) : employee ? (
                      <TeamOverview
                        name={employee.name}
                        group={employee.groups ?? []}
                        salesGoal={salesGoal}
                        salesDone={periodSales.length}
                      >
                        <EmployeeAmountTotalCard
                          total_rewards={totalRewards}
                          salesComissionAndInstallation={
                            salesComissionAndInstallation
                          }
                        />
                      </TeamOverview>
                    ) : (
                      <Typography color="text.secondary">
                        Funcionário não encontrado.
                      </Typography>
                    )}
                  </Box>
                </Grid>
                <Grid item xs={12}>
                  <Divider />
                  <Box
                    p={4}
                    sx={{
                      background: `${theme.colors.alpha.black[5]}`
                    }}
                  >
                    <Grid container spacing={4}>
                      {loadingEmployee || loadingPeriods ? (
                        <Grid item xs={12}>
                          <Box display="flex" justifyContent="center" py={4}>
                            <CircularProgress />
                          </Box>
                        </Grid>
                      ) : (
                        <>
                          <Grid item xs={12} sm={6} md={8}>
                            <TasksAnalytics
                              salesData={periodSales}
                              commercialPeriods={commercialPeriods}
                              commercialPeriod={commercialPeriod}
                              setCommercialPeriod={setCommercialPeriod}
                            />
                          </Grid>

                          <Grid item xs={12} sm={6} md={4}>
                            <Performance
                              totalSales={periodSales}
                              salesGoal={salesGoal}
                            />
                          </Grid>
                        </>
                      )}
                    </Grid>
                  </Box>
                </Grid>
                <Grid item xs={12} padding={1}>
                  {loadingEmployee || loadingPeriods ? (
                    <Box display="flex" justifyContent="center" py={4}>
                      <CircularProgress />
                    </Box>
                  ) : (
                    <EmployeeCampaignPanel rewards={periodRewards} />
                  )}
                </Grid>
                <Grid item xs={12}>
                  <Box p={4}>
                    <Projects />
                  </Box>
                  <Divider />
                </Grid>
                <Grid item xs={12}>
                  <Box
                    sx={{
                      background: `${theme.colors.alpha.black[5]}`
                    }}
                  >
                    <Grid container spacing={0}>
                      <Grid item xs={12} md={6}>
                        <Box
                          p={4}
                          sx={{
                            background: `${theme.colors.alpha.white[70]}`
                          }}
                        >
                          {/* <Checklist
                            taskList={tasksData}
                            refreshList={handleGetTasks}
                          /> */}
                        </Box>
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <Box p={4}>
                          <Profile
                            name={
                              employee?.name || 'Funcionário não encontrado'
                            }
                            email={employee?.email || 'Email não encontrado'}
                            group={employee?.groups ?? []}
                          />
                        </Box>
                      </Grid>
                    </Grid>
                  </Box>
                </Grid>
              </>
            )}
            {currentTab === 'taskSearch' && (
              <Grid item xs={12}>
                <Box p={4}>
                  <SalesList>
                    <SalesTable employeeSales={employeeSales} />
                  </SalesList>
                </Box>
              </Grid>
            )}
          </Grid>
        </Card>
      </Container>
      <Footer />
    </>
  );
}

export default SalesField;
