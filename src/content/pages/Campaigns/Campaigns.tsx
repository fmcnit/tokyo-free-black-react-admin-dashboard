import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import PageTitle from 'src/components/PageTitle';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import { PermissionsMidleware } from 'src/middlewares/permissionMidleware';

import CampaignsTable from 'src/components/CampaignTable';
import { useRequests } from 'src/utils/request';
import { Campaigns } from 'src/models/Campaings';

const CampaignsViews = () => {
    const { getCampaigns } = useRequests();

    const [campaignsData, setCampaignsData] = useState<Campaigns[]>([])
    console.log('campaignsData', campaignsData)

    const handleGetCampaigns = async () => {
        const response = await getCampaigns();

        setCampaignsData(response.data.campaigns)
    }

    useEffect(() => {
        handleGetCampaigns();
    }, [])

    return (
        <PermissionsMidleware codename="view_sales">
            <Helmet>
                <title>Campanhas</title>
            </Helmet>
            <PageTitleWrapper>
                <PageTitle
                    heading="Campanhas"
                    subHeading="Consulte as campanhas da empresa e execute ações"
                />
            </PageTitleWrapper>
            <CampaignsTable campaigns={campaignsData} />
        </PermissionsMidleware>
    );
}

export default CampaignsViews;
