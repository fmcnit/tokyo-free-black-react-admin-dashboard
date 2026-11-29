import { Suspense, lazy } from 'react';
import { Navigate } from 'react-router-dom';
import { RouteObject } from 'react-router';

import SidebarLayout from 'src/layouts/SidebarLayout';
import BaseLayout from 'src/layouts/BaseLayout';

import SuspenseLoader from 'src/components/SuspenseLoader';



const Loader = (Component) => (props) =>
  (
    <Suspense fallback={<SuspenseLoader />}>
      <Component {...props} />
    </Suspense>
  );

//Auth
const SignIn = Loader(lazy(()=> import('src/content/pages/Auth/Signin'))) 

//Groups
const Groups = Loader(
  lazy(() => import('src/content/pages/Groups/groups'))
);
const AddGroup = Loader(
  lazy(() => import('src/content/pages/Groups/groups-add'))
);
const EditGroup = Loader(
  lazy(() => import('src/content/pages/Groups/groups-edit'))
);

//Employees
const Employees = Loader(
  lazy(() => import('src/content/pages/Employees/Employees'))
);
const AddEmployees = Loader(
  lazy(() => import('src/content/pages/Employees/Employees-add'))
);
const EditEmployees = Loader(
  lazy(() => import('src/content/pages/Employees/Employees-edit'))
);

// Tasks
const Tasks = Loader(
  lazy(() => import('src/content/pages/Tasks/Tasks'))
);
const TasksAdd = Loader(
  lazy(() => import('src/content/pages/Tasks/Tasks-add'))
);
const TasksEdit = Loader(
  lazy(() => import('src/content/pages/Tasks/Tasks-edit'))
);

//Sales
const SalesField = Loader(
  lazy(() => import('src/content/dashboards/salesfield/index'))
);
const SalesPage = Loader(
  lazy(() => import('src/content/pages/Sales/Sales'))
);
const AddSales = Loader(lazy(() => import('src/content/pages/Sales/Sales-add')));
// Status

const Status404 = Loader(
  lazy(() => import('src/content/pages/Status/Status404'))
);


const routes: RouteObject[] = [
  {
    path: '',
    element: <BaseLayout />,
    children: [
      {
        path: '/dashboards/:id',
        element: <SalesField />
      },
      {
        path: '*',
        element: <Status404 />
      },
      {
        path: '/signin',
        element: <SignIn />
      },
      {
        path: '',
        element: <SidebarLayout />,
        children: [
          {
            path: '/groups',
            element: <Groups />
          },
          {
            path: '/groups-add',
            element: <AddGroup />
          },
          {
            path: '/groups/edit/:id',
            element: <EditGroup />
          }
        ]
      },
      {
        path: '',
        element: <SidebarLayout />,
        children: [
          {
            path: 'employees',
            element: <Employees />
          },
          {
            path: 'employees-add',
            element: <AddEmployees />
          },
          {
            path: 'employees/edit/:id',
            element: <EditEmployees />
          }
        ]
      },

      {
        path: '',
        element: <SidebarLayout />,
        children: [
          {
            path: 'tasks',
            element: <Tasks />
          },
          {
            path: 'tasks-add',
            element: <TasksAdd />
          },
          {
            path: 'tasks-edit',
            element: <TasksEdit />
          }
        ]
      },
      {
        path: '',
        element: <SidebarLayout />,
        children: [
          {
            path: 'sales',
            element: <SalesPage />
          },
          {
            path: 'sales-add',
            element: <AddSales />
          }
        ]
      }
    ]
  }
];

export default routes;
