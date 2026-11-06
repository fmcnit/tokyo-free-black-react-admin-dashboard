import { Container } from "@mui/material";
import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import PageTitle from "src/components/PageTitle";
import PageTitleWrapper from "src/components/PageTitleWrapper";
import TaskTable from "src/components/TaskTable";
import { PermissionsMidleware } from "src/middlewares/permissionMidleware";
import { Task } from "src/models/task";
import { useRequests } from "src/utils/request";


const Tasks = () => {
    const [requestLoading, setRequestLoading] = useState(true);
    const [tasksData, setTasksData] = useState<Task[]>([]);

    const { getTasks } = useRequests();

    const handleGetTasks = async () => {
      const response = await getTasks();

      setTasksData(response.data.tasks);
      setRequestLoading(false);
    };

    useEffect(() => {
      handleGetTasks();
    }, []);


    return (
      <PermissionsMidleware codename="view_task">
        <Helmet>
          <title>Tarefas</title>
        </Helmet>
        <PageTitleWrapper>
          <PageTitle
            heading="Tarefas"
            subHeading="Consulte todas as tarefas"
          />
        </PageTitleWrapper>

        <Container maxWidth="xl"> 
          <TaskTable
            taskList={tasksData}
            refreshList={handleGetTasks}
          />
        </Container>
      </PermissionsMidleware>
    );
}

export default Tasks;
