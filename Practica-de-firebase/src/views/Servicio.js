import React, { useEffect, useState } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  LayoutAnimation, // Para animaciones suaves de expansión
  Platform, 
  UIManager,
  Alert, // Usaremos Alert de RN para confirmar eliminación
  Image // Necesario para mostrar la imagen del servicio
} from "react-native";
import { db } from "../database/firebaseconfig.js";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import FormularioServicio from "../Components/FormularioServicio.js";
import ModalEditar from "../Components/ModalEditar.js";
import { cardStyles } from "../Styles/cardStyles.js"; // Importa los estilos de tarjeta compartidos
// Importamos 'Package' como en Modelo.js, en lugar de 'DollarSign'
import { MoreVertical, Trash2, Edit, Package, } from "react-native-feather"; 

// Habilitar LayoutAnimation en Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const Servicio = () => {
  const [servicios, setServicios] = useState([]);
  const [servicioEditar, setServicioEditar] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [expandedId, setExpandedId] = useState(null); // Estado para la tarjeta expandida

  const cargarDatos = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "Servicio"));
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setServicios(data);
    } catch (error) {
      console.error("Error al obtener documentos:", error);
    }
  };

  const eliminarServicio = async (id) => {
    Alert.alert(
      "Confirmar Eliminación",
      `¿Está seguro de que desea eliminar el servicio ${servicios.find(s => s.id === id)?.Nombre || ''}?`,
      [
        { text: "Cancelar", style: "cancel" },
        { 
          text: "Sí, Eliminar", 
          onPress: async () => {
            try {
              await deleteDoc(doc(db, "Servicio", id));
              cargarDatos(); // Recargar la lista después de eliminar
              setExpandedId(null); // Colapsar por si acaso
            } catch (error) {
              console.error("Error al eliminar:", error);
            }
          }, 
          style: 'destructive' 
        }
      ]
    );
  };

  const editarServicio = (servicio) => {
    setServicioEditar(servicio);
    setModalVisible(true);
  };

  const cerrarModal = () => {
    setModalVisible(false);
    setServicioEditar(null);
  };

  const servicioFields = [
    { key: 'Nombre', label: 'Nombre', type: 'text' },
    { key: 'Monto', label: 'Monto', type: 'text', keyboardType: 'numeric' },
    { key: 'Imagen', label: 'Imagen', type: 'image' }, // <--- CAMBIO REALIZADO
    { key: 'Comentario', label: 'Comentario', type: 'text' },
  ];

  useEffect(() => {
    cargarDatos();
  }, []);
  
  // Función para renderizar cada tarjeta de servicio
  const renderServicioCard = (servicio) => {
    const isExpanded = expandedId === servicio.id;
    const imageSource = servicio.Imagen ? { uri: servicio.Imagen } : null;

    return (         
      <View key={servicio.id} style={styles.card}>
        {imageSource ? (
          <Image
            source={imageSource}
            style={styles.cardImage}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.cardImagePlaceholder}>
            <Package size={48} color="#9CA3AF" />
          </View>
        )}
        
        {/* Encabezado y Botón de Expansión */}
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>{servicio.Nombre}</Text>
          <TouchableOpacity
            style={styles.ellipsisButton}
            onPress={() => {
              LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
              setExpandedId(isExpanded ? null : servicio.id);
            }}
          >
            <MoreVertical size={20} color="#6B7280" />
          </TouchableOpacity>
        </View>

        {/* Detalles Expandidos y Acciones */}
        {isExpanded && (
          <View style={styles.expandedDetailsContainer}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Monto: </Text>
              <Text style={styles.detailValue}>
                C${parseFloat(servicio.Monto || 0).toFixed(2)}
              </Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>ID Servicio:</Text>
              <Text style={styles.detailValue}>{servicio.id}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Descripción:</Text>
            </View>
            <Text style={styles.detailValue}>{servicio.Comentario}</Text>

            
            <View style={styles.cardActionRow}>
              <TouchableOpacity
                style={[styles.cardButton, styles.deleteButton]}
                onPress={() => eliminarServicio(servicio.id)}
              >
                <Trash2 size={16} color="#ffffffff" />
                <Text style={[styles.cardButtonText, styles.deleteButtonText]}>
                  Eliminar
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.cardButton, styles.editButton]}
                onPress={() => editarServicio(servicio)}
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

        <View style={styles.formWrapper}>
          <FormularioServicio cargarDatos={cargarDatos} />
        </View>

        <Text style={[styles.title, {marginBottom:16, marginTop:-10, }]}>Lista de servicios</Text>

        {servicios.map(renderServicioCard)}

      </ScrollView>

      <ModalEditar
        visible={modalVisible}
        onClose={cerrarModal}
        item={servicioEditar}
        collection="Servicio"
        fields={servicioFields} 
        onUpdate={cargarDatos}
        title="Editar Servicio"
      />
    </View>
  );
};

// --- 🔴 Estilos exactos copiados de Modelo.js 🔴 ---
const styles = StyleSheet.create({
  container: {
    width: '100%',
    flex: 1,
    backgroundColor: "#ffffffff",
  },
  scrollContainer: {
    padding: 2, 
    paddingBottom: 40,
    paddingTop:30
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
    padding: 15, // Igual que Modelo.js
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

export default Servicio;