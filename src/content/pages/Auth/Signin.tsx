import {
  styled,
  Box,
  Container,
  Stack,
  TextField,
  Button,
  Card,
  Snackbar,
  Typography,
} from '@mui/material';
import { useState } from 'react';
import { Helmet } from 'react-helmet-async';

import MuiAlert from '@mui/material/Alert';

import { useAuth } from 'src/utils/auth';
import { useNavigate } from 'react-router';

const MainContent = styled(Box)(
  () => `
    height: 100%;
    display: flex;
    flex: 1;
    overflow: auto;
    flex-direction: column;
    align-items: center:
    justify-content: center;
    margin-top: 150px;
`
);


const SignIn = () => {
  const navigate = useNavigate()

  const [snackBarMessage, setSnackBarMessage] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');

  const { handleSignIn } = useAuth();

  const handleSignInBtn = async () => {
    if (emailInput == '' || passwordInput == '') {
      setSnackBarMessage('Preencha todos os campos');
      return;
    }

    const requestSignIn = await handleSignIn(emailInput, passwordInput)

    if(requestSignIn.detail){
        setSnackBarMessage('Email ou senha incorretos')
        return
    }

    if(requestSignIn.data.user.is_owner){
      navigate("/employees")
      
    }else{
      const userId = requestSignIn.data.user.id
      navigate(`/dashboards/${userId}`);
    }

  }  
  return (
    <>
      <Helmet>
        <title>Login</title>
      </Helmet>

      <Snackbar
        open={snackBarMessage != ''}
        autoHideDuration={6000}
        onClose={() => setSnackBarMessage('')}
      >
        <MuiAlert style={{ color: 'whitesmoke' }} severity="error">
          {snackBarMessage}
        </MuiAlert>
      </Snackbar>

      <MainContent sx={{ flex: 1, alignItems: 'center', justifyContent: 'center', mt:0 }}>
        <Container maxWidth="sm" sx={{ textAlign: 'center'}}>
          <Card sx={{ textAlign: 'center', p: 2, backgroundColor: '#ffff', boxShadow: 'none' }}>
            <Card
              component="img" 
              src="icon-192x192.png"
              sx={{ width: '20%', backgroundColor: '#ffff', boxShadow: 'none'}}
            />

            <Typography variant="h2" textAlign={'center'} color={'red'}>
              Dashboard Especi.IA.lista
            </Typography>
          </Card>
          <Card sx={{ textAlign: 'center', mt: 3, p: 4 }}>
            <Stack spacing={3}>
              <TextField
                label="Seu Email"
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                autoComplete="new-password"
              />

              <TextField
                label="Digite sua senha"
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                autoComplete="new-password"
              />

              <Button variant="contained" onClick={handleSignInBtn} >
                Entrar
              </Button>
            </Stack>
          </Card>
        </Container>
      </MainContent>
    </>
  );
};

export default SignIn;

