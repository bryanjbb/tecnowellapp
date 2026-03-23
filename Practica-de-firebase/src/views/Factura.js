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
import FormularioFactura from "../Components/FormularioFactura.js";
import { cardStyles } from "../Styles/cardStyles.js"; // Asegúrate que la ruta sea correcta
import { MoreVertical, Trash2 } from "react-native-feather"; // Importa iconos

const Factura = () => {
  const [facturas, setFacturas] = useState([]);
  const [expandedId, setExpandedId] = useState(null); // Estado para la tarjeta expandida

  const cargarDatos = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "Factura"));
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setFacturas(data);
    } catch (error) {
      console.error("Error al obtener documentos:", error);
    }
  };

  const eliminarFactura = async (id) => {
    try {
      await deleteDoc(doc(db, "Factura", id));
      cargarDatos();
    } catch (error) {
      console.error("Error al eliminar:", error);
    }
  };

  useEffect(() => {
    cargarDatos();
    // Habilita LayoutAnimation en Android
    if (Platform.OS === 'android') {
      if (UIManager.setLayoutAnimationEnabledExperimental) {
        UIManager.setLayoutAnimationEnabledExperimental(true);
      }
    }
  }, []);

  // Función para renderizar cada tarjeta de factura
  const renderFacturaCard = (factura) => {
    const isExpanded = expandedId === factura.id;
    // Usamos el Contrato para el título, o el ID como fallback
    const title = factura.Contrato 
      ? `Contrato: ${factura.Contrato}` 
      : `Factura ID: ${factura.id.substring(0, 6)}...`;

    return (
      <View key={factura.id} style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>{title}</Text>
          <TouchableOpacity
            style={styles.ellipsisButton}
            onPress={() => {
              LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
              setExpandedId(isExpanded ? null : factura.id);
            }}
          >
            <MoreVertical size={20} color="#6B7280" />
          </TouchableOpacity>
        </View>

        {isExpanded && (
          <View style={styles.expandedDetailsContainer}>
            
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Agente:</Text>
              <Text style={styles.detailValue}>{factura.Agente}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Monto:</Text>
              <Text style={styles.detailValue}>C$ {factura.Monto_Decimal}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Cuotas:</Text>
              <Text style={styles.detailValue}>{factura.cuotas}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>ID Documento:</Text>
              <Text style={styles.detailValue}>{factura.id}</Text>
            </View>
            {/* --- FIN CAMPOS CORREGIDOS --- */}
            
            <View style={styles.cardActionRow}>
              <TouchableOpacity
                style={[styles.cardButton, styles.deleteButton]}
                onPress={() => eliminarFactura(factura.id)}
              >
                <Trash2 size={16} color="#ffffffff" />
                <Text style={[styles.cardButtonText, styles.deleteButtonText]}>
                  Eliminar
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
          <FormularioFactura cargarDatos={cargarDatos} />
        </View>

        <Text style={[styles.title, {marginBottom:16, marginTop:-10, }]}>Lista de facturas</Text>

          {facturas.map(renderFacturaCard)}
      </ScrollView>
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
    paddingTop:26,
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

export default Factura;