import { Suspense, lazy } from 'react';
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


//Sales
const SalesField = Loader(
  lazy(() => import('src/content/dashboards/salesfield/index'))
);
const SalesPage = Loader(
  lazy(() => import('src/content/pages/Sales/Sales'))
);
const AddSales = Loader(lazy(() => import('src/content/pages/Sales/Sales-add')));

//Campaigns
const Campaigns = Loader(
  lazy(() => import('src/content/pages/Campaigns/Campaigns'))
);
const CampaignFormPage = Loader(
  lazy(() => import('src/content/pages/Campaigns/CampaignFormPage'))
);
// Importer

const ImportSales = Loader(
  lazy(() => import('src/content/pages/Datacenter/ImportSales'))
);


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
        path: '/',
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
            path: 'sales',
            element: <SalesPage />
          },
          {
            path: 'sales-add',
            element: <AddSales />
          }
        ]
      },
      {
        path: '',
        element: <SidebarLayout />,
        children: [
          {
            path: 'campaigns/view',
            element: <Campaigns />
          },

          {
            path: 'campaigns/add',
            element: <CampaignFormPage mode="create" />
          }
        ]
      },
      {
        path: '',
        element: <SidebarLayout />,
        children: [
          {
            path: 'import-sales',
            element: <ImportSales />
          }
        ]
      }
    ]
  }
];

export default routes;
