import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Button,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  LogBox, // Añadido para ignorar el warning
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
// Componentes de Vistas (Asumimos que estas rutas son correctas en tu proyecto)
import Usuario from './src/views/Usuario';
import Servicio from './src/views/Servicio';
import Modelo from './src/views/Modelo';
import Factura from './src/views/Factura';
import Contrato from './src/views/Contrato';
import AccesoContrato from './src/views/AccesoContrato_fixed';
import Beneficiario from './src/views/Beneficiario';
import Cliente from './src/views/Cliente';
import AgenteCobrador from './src/views/AgenteCobrador';
import Catalogo from './src/views/Catalogo';
import Login from './src/views/Login';
import Home from './src/views/Home';
import Solicitudes from './src/views/admin/Solicitudes';
import SolicitarContrato from '../Practica-de-firebase/src/views/client/SolicitarContrato';
import Invitado from './src/views/invitado/Invitado'; 

import BottomNav from './src/Components/Navegation/BottomNav';
import Drawer from './src/Components/Navegation/Drawer';

const allScreens = [
  { key: 'home', name: 'Home', component: Home, roles: ['Cliente', 'Administrador'], showInHeader: false },
  { key: 'catalogo', name: 'Catálogo', component: Catalogo, roles: ['Cliente', 'Administrador', 'Invitado'], showInHeader: false }, // Roles expandidos
  { key: 'solicitarcontrato', name: 'Solicitar Contrato', component: SolicitarContrato, roles: ['Cliente'], showInHeader: false },
  { key: 'acceso_contrato', name: 'Acceso Contrato', component: AccesoContrato, roles: ['Cliente', 'Agente'], showInHeader: false }, // Roles expandidos
  { key: 'solicitudes', name: 'Solicitudes', component: Solicitudes, roles: ['Administrador'], showInHeader: false },
  { key: 'usuario', name: 'Usuario', component: Usuario, roles: ['Administrador'], showInHeader: false },
  { key: 'servicio', name: 'Servicio', component: Servicio, roles: ['Administrador'], showInHeader: false },
  { key: 'modelo', name: 'Modelo', component: Modelo, roles: ['Administrador'], showInHeader: false },
  { key: 'factura', name: 'Factura', component: Factura, roles: ['Administrador'], showInHeader: false },
  { key: 'contrato', name: 'Contrato', component: Contrato, roles: ['Administrador'], showInHeader: false },
  { key: 'beneficiario', name: 'Beneficiario', component: Beneficiario, roles: ['Administrador'], showInHeader: false },
  { key: 'cliente', name: 'Cliente', component: Cliente, roles: ['Administrador'], showInHeader: false },
  { key: 'agentecobrador', name: 'Agente Cobrador', component: AgenteCobrador, roles: ['Administrador'], showInHeader: false },
  { key: 'info_negocio', name: 'Información', component: Invitado, roles: ['Invitado', 'Cliente'], showInHeader: false }, // Rol Invitado como Información
];

const AUTH_DISABLED = false; // set true to bypass login for testing (creates a default admin user)

// Silencia el warning de LayoutAnimation, como en el código original 1
LogBox.ignoreLogs(['setLayoutAnimationEnabledExperimental is currently a no-op in the New Architecture.']);

export default function App() {
  const [index, setIndex] = useState(0);
  const [user, setUser] = useState(AUTH_DISABLED ? { id: 'dev-admin', Usuario: 'admin', rol: 'Administrador' } : null);
  const [loadingUser, setLoadingUser] = useState(true);
  const [menuVisible, setMenuVisible] = useState(false);

  useEffect(() => {
    if (AUTH_DISABLED) {
      setLoadingUser(false);
      return;
    }
    const load = async () => {
      try {
        const raw = await AsyncStorage.getItem('@app_user');
        if (raw) {
          setUser(JSON.parse(raw));
        }
      } catch (e) {
        console.error('Error reading saved user', e);
      } finally {
        setLoadingUser(false);
      }
    };
    load();
  }, []);

  // Implementación del filtrado de pantallas robusto (case-insensitive) del código original 1
  const userRole = user ? (user.rol || '').toString().toLowerCase() : null;
  const filteredScreens = user
    ? allScreens.filter(s => s.roles && s.roles.map(r => r.toString().toLowerCase()).includes(userRole))
    : allScreens.filter(s => s.roles && s.roles.map(r => r.toString().toLowerCase()).includes('invitado')); // Muestra solo pantallas de Invitado si no está logeado

  // Asegura que el índice esté dentro de los límites de las pantallas filtradas
  const safeIndex = Math.min(Math.max(0, index), Math.max(0, filteredScreens.length - 1));
  const Current = user ? filteredScreens[safeIndex].component : Login;
  
  // Handlers
  const handleNavigate = (newIndex) => {
    setIndex(newIndex);
    setMenuVisible(false);
  };

  /** Cierra la sesión del usuario y resetea la app */
  const handleLogout = async () => {
    await AsyncStorage.removeItem('@app_user');
    setUser(null);
    setIndex(0);
    setMenuVisible(false);
  };

  const handleGuestLogin = () => {
    // Configura el usuario Invitado y navega a la pantalla de Información (info_negocio)
    setUser({ rol: 'Invitado', Usuario: 'Invitado' });
    setMenuVisible(false);

    // Encuentra el índice de la pantalla de información para el Invitado
    const guestScreens = allScreens.filter(s => s.roles && s.roles.map(r => r.toString().toLowerCase()).includes('invitado'));
    const infoIndex = Math.max(0, guestScreens.findIndex(s => s.key === 'info_negocio'));
    setIndex(infoIndex);
  };

  const handleLogin = async (u) => {
    setUser(u);
    try {
      await AsyncStorage.setItem('@app_user', JSON.stringify(u));
    } catch (e) {
      console.error('Error saving user:', e);
    }
    
    // Lógica de redirección para Agente y reset a Home para otros
    try {
      const role = (u.rol || '').toString().toLowerCase();
      if (role === 'agente') {
        // Filtra las pantallas disponibles para el agente después del login
        const agentScreens = allScreens.filter(s => s.roles && s.roles.map(r => r.toString().toLowerCase()).includes(role));
        const idx = agentScreens.findIndex(s => s.key === 'acceso_contrato');
        if (idx >= 0) setIndex(idx);
      } else {
        // Redirige al Home (índice 0) por defecto
        setIndex(0);
      }
    } catch (e) {
      console.error('Error during post-login navigation:', e);
    }
  };


  if (loadingUser) {
    return (
      <View style={styles.app}>
        <Text style={{ padding: 20 }}>Cargando…</Text>
      </View>
    );
  }

  return (
    <View style={styles.app}>
      {user && (
  <View style={styles.header}>
    {(user.rol === 'Administrador' ||
     user.rol === 'Cliente' || 
     user.rol === 'Agente' ||
      user.rol === 'Invitado') ? (
      <TouchableOpacity
        style={styles.hamburger}
        onPress={() => setMenuVisible(true)}
      >
        <Text style={styles.Drawer}>☰</Text>
      </TouchableOpacity>
    ) : (
      <View style={{ width: 36 }} />
    )}

    <Text style={styles.title}>
      {filteredScreens[safeIndex].showInHeader !== false
        ? filteredScreens[safeIndex].name
        : ''}
    </Text>

    {user.rol !== 'Cliente' && <View style={{ width: 36 }} />}
  </View>
)}


      <View style={styles.content}>
        {user ? (
          <Current
            user={user}
            index={safeIndex}
            setIndex={setIndex}
            menuVisible={menuVisible}
            setMenuVisible={setMenuVisible}
            screens={filteredScreens}
            handleNavigate={handleNavigate}
            handleLogout={handleLogout}
          />
        ) : (
          <Login
            onLogin={handleLogin}
            onGuestLogin={handleGuestLogin} // Añadido para manejar el login de invitado
          />
        )}
      </View>


      {user && (
        <>
          <Drawer
            visible={menuVisible}
            onClose={() => setMenuVisible(false)}
            screens={filteredScreens} // Usar pantallas filtradas
            onNavigate={handleNavigate}
            onLogout={handleLogout}
          />
          <BottomNav screens={filteredScreens} index={safeIndex} setIndex={setIndex} />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    height: 79.5,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    paddingHorizontal: 12,
    backgroundColor: 'transparent',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    flex: 1,
    textAlign: 'center',
    color: '#333',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  menuButtonGrande: {
    marginTop: 20,
    backgroundColor: '#1e90ff',
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 28,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  footer: {
    height: 29.5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderColor: '#e0e0e0',
    backgroundColor: '#fff',
  },
  footerLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  hamburger: {
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  Drawer: {
    paddingTop: 20,
    fontSize: 28,
    fontWeight: 'bold',
  },
});