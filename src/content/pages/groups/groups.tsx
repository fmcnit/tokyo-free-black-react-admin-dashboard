import { Container } from '@mui/material';
import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import PageTitle from 'src/components/PageTitle';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import GroupsTable from 'src/components/groupsTable';
import { PermissionsMidleware } from 'src/middlewares/permissionMidleware';
import { GroupDetail } from 'src/models/groups';
import { useRequests } from 'src/utils/request';

const Groups = () => {
    const [requestLoading, setRequestLoading] = useState(true)
    const [groupsData, setGroupsData] = useState<GroupDetail[]>([]);

    const { getGroups } = useRequests()

    const handleGetGroups = async () => {
        const response = await getGroups()

        setGroupsData(response.data.groups)
        setRequestLoading(false)
    }

    useEffect(()=>{
        handleGetGroups()
    }, [])

    return (
      <PermissionsMidleware codename="view_group">
        <>
          <Helmet>
            <title>Cargos</title>
          </Helmet>
          <PageTitleWrapper>
            <PageTitle
              heading="Cargos"
              subHeading="Consulte os cargos da empresa e execute ações"
            />
          </PageTitleWrapper>
        </>

        <Container 
            maxWidth="xl"
            sx={{
                marginX: requestLoading ? "-5%" : 0,
                transition: 'all .3s'
            }}

        >
            <GroupsTable
                refreshList={handleGetGroups}
                groupsList={groupsData}
            />

        </Container>
      </PermissionsMidleware>
    );
}

export default Groups;
