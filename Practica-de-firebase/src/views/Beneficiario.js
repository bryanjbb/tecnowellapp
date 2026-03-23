import React, { useEffect, useState } from "react";
import { 
  View, 
  StyleSheet, 
  ScrollView, 
  Text, 
  TouchableOpacity, 
  LayoutAnimation, 
  Platform, 
  UIManager 
} from "react-native";
import { db } from "../database/firebaseconfig.js";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import FormularioBeneficiario from "../Components/FormularioBeneficiario.js";
import ModalEditar from "../Components/ModalEditar.js";
import { cardStyles } from "../Styles/cardStyles.js"; // Importa los estilos
import { MoreVertical, Trash2, Edit } from "react-native-feather"; // Importa iconos

const Beneficiario = () => {
  const [beneficiarios, setBeneficiarios] = useState([]);
  const [beneficiarioEditar, setBeneficiarioEditar] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [expandedId, setExpandedId] = useState(null); // Estado para la tarjeta expandida

  const cargarDatos = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "Beneficiario"));
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setBeneficiarios(data);
    } catch (error) {
      console.error("Error al obtener documentos:", error);
    }
  };

  const eliminarBeneficiario = async (id) => {
    try {
      await deleteDoc(doc(db, "Beneficiario", id));
      cargarDatos();
    } catch (error) {
      console.error("Error al eliminar:", error);
    }
  };

  const editarBeneficiario = (beneficiario) => {
    setBeneficiarioEditar(beneficiario);
    setModalVisible(true);
  };

  const cerrarModal = () => {
    setModalVisible(false);
    setBeneficiarioEditar(null);
  };

  const beneficiarioFields = [
    { key: 'Apellido', label: 'Apellido', type: 'text' },
    { key: 'Cedula', label: 'Cédula', type: 'text' },
    { key: 'Nombre', label: 'Nombre', type: 'text' },
    { key: 'N° Contrato', label: 'N° Contrato', type: 'text', keyboardType: 'numeric' },
    { key: 'Telefono', label: 'Teléfono', type: 'text', keyboardType: 'phone-pad' },
  ];

  useEffect(() => {
    cargarDatos();
    // Habilita LayoutAnimation en Android
    if (Platform.OS === 'android') {
      if (UIManager.setLayoutAnimationEnabledExperimental) {
        UIManager.setLayoutAnimationEnabledExperimental(true);
      }
    }
  }, []);

  // Función para renderizar cada tarjeta de beneficiario
  const renderBeneficiarioCard = (beneficiario) => {
    const isExpanded = expandedId === beneficiario.id;
    return (
      <View key={beneficiario.id} style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>{beneficiario.Nombre} {beneficiario.Apellido}</Text>
          <TouchableOpacity
            style={styles.ellipsisButton}
            onPress={() => {
              LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
              setExpandedId(isExpanded ? null : beneficiario.id);
            }}
          >
            <MoreVertical size={20} color="#6B7280" />
          </TouchableOpacity>
        </View>

        {isExpanded && (
          <View style={styles.expandedDetailsContainer}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Cédula:</Text>
              <Text style={styles.detailValue}>{beneficiario.Cedula}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>N° Contrato:</Text>
              <Text style={styles.detailValue}>{beneficiario['N° Contrato']}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Teléfono:</Text>
              <Text style={styles.detailValue}>{beneficiario.Telefono}</Text>
            </View>
            
            <View style={styles.cardActionRow}>
              <TouchableOpacity
                style={[styles.cardButton, styles.deleteButton]}
                onPress={() => eliminarBeneficiario(beneficiario.id)}
              >
                <Trash2 size={16} color="#ffffffff" />
                <Text style={[styles.cardButtonText, styles.deleteButtonText]}>
                  Eliminar
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.cardButton, styles.editButton, { marginLeft: 8 }]}
                onPress={() => editarBeneficiario(beneficiario)}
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
          <FormularioBeneficiario cargarDatos={cargarDatos} />
        </View>
        
        <Text style={[styles.title, {marginBottom:16, marginTop:-10, }]}>Lista de Beneficiarios</Text>

        {/* Mapeo de beneficiarios a tarjetas */}
        {beneficiarios.map(renderBeneficiarioCard)}


      </ScrollView>

      <ModalEditar
        visible={modalVisible}
        onClose={cerrarModal}
        item={beneficiarioEditar}
        collection="Beneficiario"
        fields={beneficiarioFields}
        onUpdate={cargarDatos}
        title="Editar Beneficiario"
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
    padding: 2, // Ajustado para dar espacio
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

export default Beneficiario;