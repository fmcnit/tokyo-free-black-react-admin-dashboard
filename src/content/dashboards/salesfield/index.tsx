import { ChangeEvent, useEffect, useState } from 'react';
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
  Avatar,
  styled
} from '@mui/material';
import PageTitleWrapper from 'src/components/PageTitleWrapper';

import TeamOverview from './TeamOverview';
import TasksAnalytics from './TasksAnalytics';
import Performance from './Performance';
import Projects from './Projects';
import Profile from './Profile';
import { useRequests } from 'src/utils/request';
import { useParams } from 'react-router';
import { Group } from 'src/models/groups';
import SalesList from './SalesList';
import { SaleDetail, Sales } from 'src/models/sales';
import SalesTable from 'src/components/SalesTable';
import { ApiGetTotalRewards, Campaigns, EmployeeCampaignReward } from 'src/models/Campaings';
import EmployeeAmountTotalCard from 'src/components/EmployeeAmountTotalCard';
import { ApiGetEmployeeRewardsDetail } from 'src/models/employee';
import EmployeeCampaignPanel from './EmployeeCampaignCard';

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
 
  const [currentTab, setCurrentTab] = useState<string>('analytics');

  const [employeeId, setEmployeeId] = useState<number>(0);
  const [employeeSales, setEmployeeSales] = useState<SaleDetail[]>([]);
  const [nameEmployee, setNameEmployee] = useState('');
  const [emailEmployee, setEmailEmployee] = useState('');
  const [groupsEmployee, setGroupsEmployee] = useState<Group[]>([]);
  const [registration, setRegistration] = useState('');

  const [totalRewardsDetails, setTotalRewardsDetails] =
    useState<ApiGetEmployeeRewardsDetail | null>(null);

  const salesGoal = 6; // Define a goal for the number of sales

  const { getEmployeeByUserId, getEmployeeCampaignRewardsDetail } =
    useRequests();

  const { id: userId } = useParams()

  const handleGetEmployeeSalesById = async () => {
    
    const employeeData = await getEmployeeByUserId(+userId);
    if (employeeData.detail) {
      return
    }  
    setEmployeeId(employeeData.data.id);
    setNameEmployee(employeeData.data.name);
    setEmailEmployee(employeeData.data.email);
    setRegistration(employeeData.data.registration);
    setGroupsEmployee(employeeData.data.groups);
    setEmployeeSales(employeeData.data.sales)
    
    const campaignRewardsResponse = await getEmployeeCampaignRewardsDetail(employeeData.data.id);
    
    if(campaignRewardsResponse.detail){
      return
    }
    setTotalRewardsDetails(campaignRewardsResponse.data);
  }

  useEffect(()=>{
    handleGetEmployeeSalesById()
  },[])
  

  const tabs = [
    { value: 'analytics', label: 'Analise de Comissão' },
    { value: 'taskSearch', label: 'Lista de Vendas' }
  ];

  const handleTabsChange = (_event: ChangeEvent<{}>, value: string): void => {
    setCurrentTab(value);
  };

  const handleSalesComissionAndInstallation = () => {
    
    if(employeeSales.length === 0){
      return 0
    }
    const salesComission = employeeSales.reduce((total, sale) => total + sale.comission_amount, 0);
    const installationComission = employeeSales.reduce((total, sale) => total + sale.amount_installation, 0);
    return salesComission + installationComission;
  }

  const salesComissionAndInstallation = handleSalesComissionAndInstallation();

  return (
    <>
      <Helmet>
        <title>Especialista Dashboard</title>
      </Helmet>
      <PageTitleWrapper>
        <PageHeader
          name={nameEmployee}
          email={emailEmployee}
          registration={registration}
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
                    <TeamOverview
                      name={nameEmployee}
                      group={groupsEmployee}
                      salesGoal={salesGoal}
                      salesDone={employeeSales.length}
                    >
                      <EmployeeAmountTotalCard
                        total_rewards={totalRewardsDetails?.total_rewards || 0}
                        salesComissionAndInstallation={salesComissionAndInstallation}
                      />
                    </TeamOverview>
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
                      <Grid item xs={12} sm={6} md={8}>
                        <TasksAnalytics salesData={employeeSales} />
                      </Grid>
                      <Grid item xs={12} sm={6} md={4}>
                        <Performance
                          totalSales={employeeSales}
                          salesGoal={salesGoal}
                        />
                      </Grid>
                      
                      
                    </Grid>
                  </Box>
                </Grid>
                <Grid item xs={12} padding={1}>
                  {totalRewardsDetails && (
                        <EmployeeCampaignPanel
                          rewardsDetails={totalRewardsDetails}
                        />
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
                            name={nameEmployee}
                            email={emailEmployee}
                            group={groupsEmployee}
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


