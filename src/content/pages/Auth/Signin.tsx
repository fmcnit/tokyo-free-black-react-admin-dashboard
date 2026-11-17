import {
  styled,
  Box,
  Container,
  Stack,
  TextField,
  Button,
  Card,
  Snackbar,
  Typography
} from '@mui/material';
import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';

import MuiAlert from '@mui/material/Alert';

import { useAuth } from 'src/utils/auth';
import { useNavigate } from 'react-router';
import { useRequests } from 'src/utils/request';
import { Employee, EmployeeDetail } from 'src/models/employee';
import { User } from 'src/models/auth';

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
  const [is_owner, setIs_owner] = useState(false)
  const [userData, setUserData] = useState<User>({
    id: 0,
    name: '',
    email: '',
    password: '',
    is_owner: false
  })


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

    const requestData = requestSignIn.data.user.is_owner

    

    console.log(requestData)
    
    if(userData.is_owner){
      navigate("/employee")
    }else{
      navigate('/tasks');
    }

    
  };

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

      <MainContent>
        <Container maxWidth="sm">
          <Typography variant="h2" textAlign={'center'} color={'red'}>
            DASHBOARD SALES VERISURE
          </Typography>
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

              <Button variant="outlined" onClick={handleSignInBtn}>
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
