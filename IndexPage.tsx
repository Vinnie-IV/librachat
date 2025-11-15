import { Link as RouterLink } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box
} from '@mui/material';

function IndexPage() {
  return (
    // Box principal com fundo escuro
    <Box sx={{ flexGrow: 1, backgroundColor: '#EEEEEE', minHeight: '100vh' }}>
      
      {/* 1. Navbar (AppBar) */}
      <AppBar 
        position="static" 
        sx={{ backgroundColor: '#EEEE', boxShadow: 'none', borderBottom: '1px solid #333' }}
      >
        <Toolbar>
          {/* Título/Logo em laranja (#F98E1D) */}
          <Typography
            variant="h6"
            component={RouterLink}
            to="/"
            sx={{ 
              flexGrow: 1, 
              textDecoration: 'none', 
              color: '#F98E1D', 
              fontWeight: 'bold' 
            }}
          >
            Sign Class
          </Typography>

          {/* Links de Navegação */}
          <Button
            sx={{ color: '#151515' }}
            component={RouterLink}
            to="/login"
          >
            Entrar
          </Button>
          <Button
            variant="contained" 
            sx={{ 
              ml: 2, 
              backgroundColor: '#F98E1D',
              '&:hover': { backgroundColor: '#e07d0f' }
            }}
            component={RouterLink}
            to="/signin"
          >
            CRIAR CONTA
          </Button>
        </Toolbar>
      </AppBar>

      {/* 2. Conteúdo Principal (Hero Section) */}
      <Container maxWidth="lg">
        <Box
          sx={{
            py: 16,
            textAlign: 'center',
            minHeight: '80vh', 
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          {/* Título em destaque com a cor laranja */}
          <Typography
            variant="h2"
            component="h1"
            gutterBottom
            fontWeight={900}
            sx={{ color: '#F98E1D' }} 
          >
            Transforme seu Conhecimento.
          </Typography>

          {/* Subtítulo em texto claro */}
          <Typography
            variant="h5"
            paragraph
            sx={{ mb: 5, color: '#151515' }}
          >
            Aprenda a ver o que os outros tem a dizer
          </Typography>

          {/* Botão de Ação Principal em laranja */}
          <Button
            variant="contained"
            size="large"
            sx={{ 
              width: 'fit-content', 
              mx: 'auto', 
              mt: 3, 
              p: 2,
              backgroundColor: '#F98E1D',
              '&:hover': { backgroundColor: '#e07d0f' }
            }}
            component={RouterLink}
            to="/signin"
          >
            COMEÇAR SUA JORNADA
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

export default IndexPage;