import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";

const TablaContrato = ({ contratos, eliminarContrato, editarContrato }) => {
  return (
    <View style={styles.container}>
      {contratos.map((contrato) => (
        <View key={contrato.id} style={styles.card}>
          <View style={styles.infoWrap}>
            <Text style={styles.cardTitle}>Contrato #{contrato.id}</Text>
            <Text style={styles.cardDetail}>Cliente: {contrato.Cliente}</Text>
            <Text style={styles.cardDetail}>Beneficiarios: {contrato.Cantida_de_Beneficiario}</Text>
            <Text style={styles.cardDetail}>Cuotas: {contrato.Cuotas}</Text>
            <Text style={styles.cardDetail}>Estado: {contrato.Estado}</Text>
            <Text style={styles.cardDetail}>Fecha Inicio: {contrato.Fecha_Inicio}</Text>
            <Text style={styles.cardDetail}>Fecha Fin: {contrato.Fecha_Fin}</Text>
            <Text style={styles.cardDetail}>Monto: C$ {contrato.Monto}</Text>
          </View>
          <View style={styles.cardActions}>
            <TouchableOpacity style={styles.editButton} onPress={() => editarContrato(contrato)}>
              <Text style={styles.editButtonText}>Editar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.deleteButton} onPress={() => eliminarContrato(contrato.id)}>
              <Text style={styles.deleteButtonText}>Eliminar</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 8 },
  titulo: { fontSize: 20, fontWeight: "700", marginBottom: 16, color: '#12323b' },
  card: { backgroundColor: "#fff", borderRadius: 14, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: '#e3e8ee', shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 8, elevation: 3 },
  infoWrap: { marginBottom: 10 },
  cardTitle: { fontSize: 17, fontWeight: '700', color: '#12323b', marginBottom: 4 },
  cardDetail: { fontSize: 14, color: '#555', marginBottom: 2 },
  cardActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10 },
  editButton: { backgroundColor: '#1e90ff', paddingVertical: 10, paddingHorizontal: 18, borderRadius: 8, marginRight: 8 },
  editButtonText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  deleteButton: { backgroundColor: '#ff0000ff', borderWidth: 1, borderColor: '#ff4444', paddingVertical: 10, paddingHorizontal: 18, borderRadius: 8 },
  deleteButtonText: { color: '#ffffffff', fontWeight: '700', fontSize: 15 },
});

export default TablaContrato;