import React from 'react';
import { View,Text,Button,StyleSheet,TouchableOpacity,
Modal,
  ScrollView,
} from 'react-native';

/**
 * Componente del Menú Lateral Desplegable (Modal).
 *
 * @param {object} props
 * @param {boolean} props.visible - Si el menú debe estar visible o no.
 * @param {function} props.onClose - Función para cerrar el menú.
 * @param {Array} props.screens - El array de pantallas para mostrar en la lista.
 * @param {function} props.onNavigate - Función que se llama al seleccionar un ítem (recibe el índice).
 * @param {function} props.onLogout - Función para manejar el cierre de sesión.
 */
const Drawer = ({ visible, onClose, screens, onNavigate, onLogout }) => {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      {/* Capa que cierra al tocar fuera */}
      <TouchableOpacity
        style={styles.menuOverlay}
        activeOpacity={1}
        onPress={onClose}
      >
        {/* Menú en sí */}
        <View style={styles.menuContainerLeft}>
          <Text style={styles.menuTitle}>Menú - Opciones</Text>
          <ScrollView>
            {screens.map((s, i) => (
              <TouchableOpacity
                key={s.key}
                style={styles.menuItem}
                onPress={() => onNavigate(i)} // Usamos la nueva prop onNavigate
              >
                <Text style={styles.menuItemText}>{s.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 12,
            }}
          >
            <Button
              title="Salir de la cuenta"
              color="#ff4444"
              onPress={onLogout} // Usamos la nueva prop onLogout
            />
          </View>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

// Estilos que movimos de App.js
const styles = StyleSheet.create({
  menuOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0)', // Oscurece el fondo
    justifyContent: 'flex-start',
    alignItems: 'flex-start', // Posiciona el menú a la izquierda
  },
  menuContainerLeft: {
    backgroundColor: '#fff', // Fondo sólido para el menú
    width: '70%', // Ancho del menú
    height: '100%',
    borderTopRightRadius: 12,
    borderBottomRightRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  menuTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
    color: '#333',
  },
  menuItem: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  menuItemText: {
    fontSize: 16,
    color: '#555',
  },
});

export default Drawer;