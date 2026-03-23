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
  Image 
} from "react-native";
import { db } from "../database/firebaseconfig.js";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import FormularioModelo from "../Components/FormularioModelo.js";
import ModalEditar from "../Components/ModalEditar.js";
import { cardStyles } from "../Styles/cardStyles.js"; // Importa los estilos
import { MoreVertical, Trash2, Edit, Package } from "react-native-feather"; // Importa iconos

const Modelo = () => {
  const [modelos, setModelos] = useState([]);
  const [modeloEditar, setModeloEditar] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [expandedId, setExpandedId] = useState(null); // Estado para la tarjeta expandida

  const cargarDatos = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "Modelo"));
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setModelos(data);
    } catch (error) {
      console.error("Error al obtener documentos:", error);
    }
  };

  const eliminarModelo = async (id) => {
    try {
      await deleteDoc(doc(db, "Modelo", id));
      cargarDatos();
    } catch (error) {
      console.error("Error al eliminar:", error);
    }
  };

  const editarModelo = (modelo) => {
    setModeloEditar(modelo);
    setModalVisible(true);
  };

  const cerrarModal = () => {
    setModalVisible(false);
    setModeloEditar(null);
  };

  const modeloFields = [
    { key: 'Color', label: 'Color', type: 'text' },
    { key: 'Medida', label: 'Medida', type: 'text' },
    { key: 'Modelo', label: 'Modelo', type: 'text' },
    { key: 'Nombre', label: 'Nombre', type: 'text' },
    { key: 'Imagen', label: 'Imagen', type: 'image' },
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

  // Función para renderizar cada tarjeta de modelo
  const renderModeloCard = (modelo) => {
    const isExpanded = expandedId === modelo.id;
    const imageSource = modelo.Imagen ? { uri: modelo.Imagen } : null;

    return (
      <View key={modelo.id} style={styles.card}>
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
        
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>{modelo.Nombre}</Text>
          <TouchableOpacity
            style={styles.ellipsisButton}
            onPress={() => {
              LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
              setExpandedId(isExpanded ? null : modelo.id);
            }}
          >
            <MoreVertical size={20} color="#6B7280" />
          </TouchableOpacity>
        </View>

        {isExpanded && (
          <View style={styles.expandedDetailsContainer}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Modelo:</Text>
              <Text style={styles.detailValue}>{modelo.Modelo}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Color:</Text>
              <Text style={styles.detailValue}>{modelo.Color}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Medida:</Text>
              <Text style={styles.detailValue}>{modelo.Medida}</Text>
            </View>
            
            <View style={styles.cardActionRow}>
              <TouchableOpacity
                style={[styles.cardButton, styles.deleteButton]}
                onPress={() => eliminarModelo(modelo.id)}
              >
                <Trash2 size={16} color="#ffffffff" />
                <Text style={[styles.cardButtonText, styles.deleteButtonText]}>
                  Eliminar
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.cardButton, styles.editButton]}
                onPress={() => editarModelo(modelo)}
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
        {/* Contenedor visual elegante solo para el formulario */}
        <View style={styles.formWrapper}>
          <FormularioModelo cargarDatos={cargarDatos} />
        </View>

        <Text style={[styles.title, {marginBottom:16, marginTop:-10, }]}>Lista de modelos</Text>

        {/* Mapeo de modelos a tarjetas */}
        {modelos.map(renderModeloCard)}

      </ScrollView>

      <ModalEditar
        visible={modalVisible}
        onClose={cerrarModal}
        item={modeloEditar}
        collection="Modelo"
        fields={modeloFields}
        onUpdate={cargarDatos}
        title="Editar Modelo"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollContainer: {
    padding: 2, // Añadido padding para que las tarjetas no peguen al borde
    paddingBottom: 40,
    paddingTop:30
  },
  title: {
    fontSize: 22,
    fontWeight: "900",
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

export default Modelo;