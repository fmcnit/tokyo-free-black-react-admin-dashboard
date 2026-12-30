import { ApiGetUser, ApiSignIn } from 'src/models/auth';
import { useApi } from './api';
import { ApiGetPermissions } from 'src/models/permission';
import { ApiGetGroups, ApiGetOneGroup } from 'src/models/groups';
import { ApiGetEmployeeRewardsDetail, ApiGetEmployees, ApiGetOneEmployee } from 'src/models/employee';

import { ApiGetOneSale, ApiGetSales } from 'src/models/sales';
import { ApiGetCampaigns, ApiGetOneCampaign, ApiGetTotalRewards } from 'src/models/Campaings';
import { ApiImportSalesExcel } from 'src/models/Import_sales_excel';

// Authentication
const signIn = async ({
  email,
  password
}: {
  email: string;
  password: string;
}) => {
  const response = await useApi<ApiSignIn>(
    'auth/signin',
    'POST',
    { email, password },
    false
  );

  return response;
};

const getUser = async () => {
  const response = await useApi<ApiGetUser>('auth/user');

  return response;
};

//Permissions

const getPermissions = async () => {
  const response = await useApi<ApiGetPermissions>('companies/permissions');

  return response;
};

// Groups

const getGroups = async () => {
  const response = await useApi<ApiGetGroups>('companies/groups');

  return response;
};

const getOneGroup = async (id: number) => {
  const response = await useApi<ApiGetOneGroup>(`companies/groups/${id}`);

  return response;
};

const editGroup = async (
  id: number,
  {
    name,
    permissions
  }: {
    name?: string;
    permissions?: string;
  }
) => {
  const response = await useApi(`companies/groups/${id}`, 'PUT', {
    name,
    permissions
  });

  return response;
};

const addGroup = async ({
  name,
  permissions
}: {
  name: string;
  permissions: string;
}) => {
  const response = await useApi('companies/groups', 'POST', {
    name,
    permissions
  });

  return response;
};

const deleteGroup = async (id: number) => {
  const response = await useApi(`companies/groups/${id}`, 'DELETE');

  return response;
};

// Employees

const getEmployees = async () => {
  const response = await useApi<ApiGetEmployees>(`companies/employees`);

  return response;
};

const getOneEmployees = async (id: number) => {
  const response = await useApi<ApiGetOneEmployee>(`companies/employees/${id}`);

  return response;
};

const getEmployeeByUserId = async (userId: number) => {
  const response = await useApi<ApiGetOneEmployee>(
    `companies/employees/by-user/${userId}`
  );

  return response;
};

const addEmployees = async ({
  name,
  email,
  password,
  date_initial,
  registration,
  
}: {
  name: string;
  email: string;
  password: string;
  date_initial: string;
  registration: string;
  
}) => {
  const response = await useApi('companies/employees', 'POST', {
    name,
    email,
    password,
    date_initial,
    registration,
    
  });
  
  return response;
};

const editEmployees = async (
  id: number,
  {
    name,
    email,
    registration,
    date_initial,
    groups
  }: {
    name?: string;
    email?: string;
    registration?: string;
    date_initial?: string;
    groups: string;
  }
) => {
  const response = await useApi(`companies/employees/${id}`, 'PUT', {
    name,
    email,
    registration,
    date_initial,
    groups
  });

  return response;
};

const deleteEmployees = async (id: number) => {
  const response = await useApi(`companies/employees/${id}`, 'DELETE');

  return response;
};

// Sales

const getSales = async () => {
  const response = await useApi<ApiGetSales>(`companies/sales`);

  return response;
};

const getSaleDetail = async (id: number) => {
  const response = await useApi<ApiGetOneSale>(`companies/sales/${id}`);

  return response;
};

const addSale = async ({
  contract,
  client,
  sale_amount,
  date_sale,
  type_sale,
  amount_installation,
  employee_id
}: {
  contract: string;
  client: string;
  sale_amount: number;
  date_sale: string;
  type_sale: string;
  amount_installation: number;
  employee_id: number;
}) => {
  const response = await useApi<ApiGetOneSale>('companies/sales', 'POST', {
    contract,
    client,
    sale_amount,
    date_sale,
    type_sale,
    amount_installation,
    employee_id
  });

  return response;
};

const deleteSales = async (id: number) => {
  const response = await useApi(`companies/sales/${id}`, 'DELETE');

  return response;
};

//Campaigns

const getCampaigns = async ()=>{
  const response = await useApi<ApiGetCampaigns>(
    'companies/campaigns', 'GET'
  )
  return response
}

const getOneCampaign = async (id: number)=>{
  const response = await useApi<ApiGetOneCampaign>(
    `companies/campaigns/${id}`, 'GET'
  )
  return response
}

const addCampaigns = async ({
    name,
    description,
    start_date,
    end_date,
    reward_amount,
    status,
    min_quantity,
    min_quantity_rp,
    
}: {
    name: string;
    description: string | null;
    start_date: string;
    end_date: string;
    reward_amount: string;
    status: 'draft' | 'active' | 'finished' | 'canceled';
    min_quantity: number;
    min_quantity_rp: number;
}) => {
  const response = await useApi('companies/campaigns', 'POST', {
    name,
    description,
    start_date,
    end_date,
    reward_amount,
    status,
    min_quantity,
    min_quantity_rp,

  });

  return response;
};

const deleteCampaigns = async (id: number) => {
  const response = await useApi(`companies/campaigns/${id}`, 'DELETE');

  return response;
};

const getCampaignRewards= async (employee) =>{
    const response = await useApi<ApiGetTotalRewards>(`companies/campaigns/rewards/${employee}`, 'GET');
    
    return response;
}

const getEmployeeCampaignRewardsDetail = async (employee) =>{
  const response = await useApi<ApiGetEmployeeRewardsDetail>(`companies/campaigns/employee-rewards/${employee}`, 'GET');

  return response;
};

const importSalesExcel = async (file: File): Promise<ApiImportSalesExcel> => {
  const formData = new FormData();

  formData.append('file', file);

  const response = await useApi<ApiImportSalesExcel>('datacenter/import-sales', 'POST', formData);

  return response.data;
};

export const useRequests = () => ({
  //Auth
  signIn,
  getUser,

  //Permission
  getPermissions,

  //Groups
  getGroups,
  getOneGroup,
  addGroup,
  editGroup,
  deleteGroup,

  // Employees
  getEmployees,
  getOneEmployees,
  getEmployeeByUserId,
  addEmployees,
  editEmployees,
  deleteEmployees,

  // Sales
  getSales,
  getSaleDetail,
  addSale,
  deleteSales,

  //Campaigns
  getOneCampaign,
  addCampaigns,
  getCampaigns,
  deleteCampaigns,
  getCampaignRewards,
  getEmployeeCampaignRewardsDetail,

  // Excel
  importSalesExcel

})
