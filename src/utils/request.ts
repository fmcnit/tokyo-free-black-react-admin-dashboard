import { ApiGetUser, ApiSignIn } from 'src/models/auth';
import { useApi } from './api';
import { ApiGetPermissions } from 'src/models/permission';
import { ApiGetGroups, ApiGetOneGroup } from 'src/models/groups';
import { ApiGetEmployees, ApiGetOneEmployee } from 'src/models/employee';
import { ApiGetOneTask, ApiGetTasks } from 'src/models/task';
import { ApiGetOneSale, ApiGetSales } from 'src/models/sales';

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
  password
}: {
  name: string;
  email: string;
  password: string;
}) => {
  const response = await useApi('companies/employees', 'POST', {
    name,
    email,
    password
  });

  return response;
};

const editEmployees = async (
  id: number,
  {
    name,
    email,
    groups
  }: {
    name?: string;
    email?: string;
    groups: string;
  }
) => {
  const response = await useApi(`companies/employees/${id}`, 'PUT', {
    name,
    email,
    groups
  });
  
  return response;
};

const deleteEmployees = async (id: number) => {
  const response = await useApi(`companies/employees/${id}`, 'DELETE');

  return response;
};

// Tasks

const getTasks = async () => {
  const response = await useApi<ApiGetTasks>(`companies/tasks`);

  return response;
};

const getOneTask = async (id: number) => {
  const response = await useApi<ApiGetOneTask>(`companies/tasks/${id}`);

  return response;
};

const addTask = async ({
  title,
  description,
  due_date,
  employee_id,
  status_id
}: {
  title?:string,
  description?: string,
  due_date?: string,
  employee_id: number,
  status_id: number
}) => {
  const response = await useApi<ApiGetOneTask>('companies/tasks', 'POST', {
    title,
    description,
    due_date,
    employee_id,
    status_id
  });

  return response;
};

const editTask = async (
  id: number,
  {
    title,
    description,
    due_date,
    employee_id,
    status_id
  }: {
    title?: string;
    description?: string;
    due_date?: string;
    employee_id?: number;
    status_id?: number;
  }
) => {
  const response = await useApi<ApiGetOneTask>(`companies/tasks/${id}`, 'PUT', {
    title,
    description,
    due_date,
    employee_id,
    status_id
  });

  return response;
};

const deleteTask = async (id: number) => {
  const response = await useApi(`companies/Task/${id}`, 'DELETE');

  return response;
};

const getSales = async () => {
  const response = await useApi<ApiGetSales>(`companies/sales`);

  return response;
};

const getSaleDetail = async (id: number) => {
  const response = await useApi<ApiGetOneSale>(`companies/sales/${id}`);

  return response;
};

const addSale = async ({ 
  client,
  direct_commission,
  date_sale,
  type_sale,
  amount_installation,
  employee_id
}: {
  client: string;
  direct_commission: number;
  date_sale: string;
  type_sale: string;
  amount_installation: number;
  employee_id: number;
}) => {
  const response = await useApi<ApiGetOneSale>('companies/sales', 'POST', {
    client,
    direct_commission,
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

    // Tasks
    getTasks,
    getOneTask,
    addTask,
    editTask,
    deleteTask,

    // Sales
    getSales,
    getSaleDetail,
    addSale,
    deleteSales
});
