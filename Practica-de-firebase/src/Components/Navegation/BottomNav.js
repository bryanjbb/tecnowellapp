import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

const BottomNav = ({ screens, index, setIndex }) => {
  const icons = {
    home: 'home',
    solicitarcontrato: 'file-signature',
    solicitudes: 'inbox',
    catalogo: 'book-open',
    acceso_contrato: 'file-contract',
    usuario: 'user',
    servicio: 'concierge-bell',
    modelo: 'clipboard-list',
    factura: 'file-invoice-dollar',
    contrato: 'file-contract',
    beneficiario: 'users',
    cliente: 'user-friends',
    agentecobrador: 'hand-holding-usd',
    info_negocio: 'info-circle',
  };

  return (
    <View style={styles.container}>
      {screens.map((s, i) => (
        <TouchableOpacity
          key={s.key}
          style={[styles.item, index === i && styles.active]}
          onPress={() => setIndex(i)}
        >
          <FontAwesome5
            name={icons[s.key] || 'question-circle'}
            size={25}
            color={index === i ? '#000000ff' : '#727272ff'}
          />
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: 90,
    borderTopWidth: 1,
    borderRadius: 15,
    borderColor: '#eee',
    backgroundColor: '#fff',
  },
  
  item: {
    flex: 1,
    paddingVertical: 13,
    alignItems: 'center',

  },
  active: {
  },
});

export default BottomNav;
