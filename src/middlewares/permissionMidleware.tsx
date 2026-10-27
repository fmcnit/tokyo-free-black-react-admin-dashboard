import { Box, Button, Container, Typography } from '@mui/material';
import { ReactNode } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from 'src/utils/auth';


type Props = {
    children: ReactNode
    codename: string
}


export const PermissionsMidleware = ({ children, codename }: Props) => {
    const navigate = useNavigate()

    const { handlePermissionExists } = useAuth()

    const handleRefreshPage = ()=>{
        navigate(0)
    }

    if(!handlePermissionExists(codename)) {
        return (
          <Container maxWidth="sm" sx={{ mt: 16 }}>
            <Box textAlign={'center'}>
              <img
                src="/static/images/status/500.svg"
                alt="status-500"
                height={260}
              />
              <Typography variant="h2" sx={{ my: 2 }}>
                Você ainda não tem permissão para acessar essa área!
              </Typography>
              <Typography color={"text.secondary"} sx={{ mb: 4 }}>
                Solicite a autorização para acessar essa área
              </Typography>
              <Button onClick={handleRefreshPage} variant='contained' sx={{ml: 1}}>
                Atualizar autorização
              </Button>
            </Box>
          </Container>
        );
    }

    return (
        <div>
            {children}
        </div>
    );
}


