import React, { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  TouchableOpacity,
  LayoutAnimation,
  Platform,
  UIManager,
} from "react-native";
import { db } from "../database/firebaseconfig.js";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import FormularioAgenteCobrador from "../Components/FormularioAgenteCobrador.js";
import ModalEditar from "../Components/ModalEditar.js";
import { cardStyles } from "../Styles/cardStyles.js"; // Importa los estilos de tarjeta
import { MoreVertical, Trash2, Edit } from "react-native-feather"; // Importa iconos

const AgenteCobrador = () => {
  const [agentes, setAgentes] = useState([]);
  const [agenteEditar, setAgenteEditar] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [expandedId, setExpandedId] = useState(null); // Estado para la tarjeta expandida

  const cargarDatos = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "Agente_Cobrador"));
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setAgentes(data);
    } catch (error) {
      console.error("Error al obtener documentos:", error);
    }
  };

  const eliminarAgenteCobrador = async (id) => {
    try {
      await deleteDoc(doc(db, "Agente_Cobrador", id));
      cargarDatos();
    } catch (error) {
      console.error("Error al eliminar:", error);
    }
  };

  const editarAgenteCobrador = (agente) => {
    setAgenteEditar(agente);
    setModalVisible(true);
  };

  const cerrarModal = () => {
    setModalVisible(false);
    setAgenteEditar(null);
  };

  const agenteFields = [
    { key: 'Nombre', label: 'Nombre', type: 'text' },
    { key: 'Telefono', label: 'Teléfono', type: 'text', keyboardType: 'phone-pad' },
  ];

  useEffect(() => {
    cargarDatos();
    // Habilita LayoutAnimation en Android
    if (Platform.OS === "android") {
      if (UIManager.setLayoutAnimationEnabledExperimental) {
        UIManager.setLayoutAnimationEnabledExperimental(true);
      }
    }
  }, []);

  // Función para renderizar cada tarjeta de agente
  const renderAgenteCard = (agente) => {
    const isExpanded = expandedId === agente.id;
    return (
      <View key={agente.id} style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>{agente.Nombre}</Text>
          <TouchableOpacity
            style={styles.ellipsisButton}
            onPress={() => {
              LayoutAnimation.configureNext(
                LayoutAnimation.Presets.easeInEaseOut
              );
              setExpandedId(isExpanded ? null : agente.id);
            }}
          >
            <MoreVertical size={20} color="#6B7280" />
          </TouchableOpacity>
        </View>

        {isExpanded && (
          <View style={styles.expandedDetailsContainer}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Teléfono:</Text>
              <Text style={styles.detailValue}>{agente.Telefono}</Text>
            </View>

            <View style={styles.cardActionRow}>
              <TouchableOpacity
                style={[styles.cardButton, styles.deleteButton]}
                onPress={() => eliminarAgenteCobrador(agente.id)}
              >
                <Trash2 size={16} color="#ffffffff" />
                <Text style={[styles.cardButtonText, styles.deleteButtonText]}>
                  Eliminar
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.cardButton, styles.editButton, { marginLeft: 8 }]}
                onPress={() => editarAgenteCobrador(agente)}
              >
                <Edit size={16} color="#ffffffff" />
                <Text style={[styles.cardButtonText, styles.editButtonText]}>
                  Editar
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* 🔹 Tarjeta del formulario */}
        <View style={styles.formWrapper}>
          <FormularioAgenteCobrador cargarDatos={cargarDatos} />
        </View>

        <Text style={[styles.title, {marginBottom:16, marginTop:-10, }]}>Cobradores registrados</Text>

        {/* Mapeo de agentes a tarjetas */}
        {agentes.map(renderAgenteCard)}
      </ScrollView>

      <ModalEditar
        visible={modalVisible}
        onClose={cerrarModal}
        item={agenteEditar}
        collection="Agente_Cobrador"
        fields={agenteFields}
        onUpdate={cargarDatos}
        title="Editar Agente Cobrador"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollContainer: {
    padding: 2,
    paddingBottom: 40,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#444444", 
    textAlign: "center",
    marginBottom: 5,
  },
  formWrapper: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 15,
    marginBottom: 28,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
    borderWidth: 1,
    borderColor: "#e3e8ee",
  },
  ...cardStyles, // Expande los estilos de la tarjeta aquí
});

export default AgenteCobrador;