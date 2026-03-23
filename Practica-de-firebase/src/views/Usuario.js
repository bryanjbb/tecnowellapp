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
import FormularioUsuario from "../Components/FormularioUsuario.js";
import { cardStyles } from "../Styles/cardStyles.js"; // Importa los estilos de tarjeta
import { MoreVertical, Trash2 } from "react-native-feather"; // Importa iconos

const Usuario = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [expandedId, setExpandedId] = useState(null); // Estado para la tarjeta expandida

  const cargarDatos = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "Usuario"));
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setUsuarios(data);
    } catch (error) {
      console.error("Error al obtener documentos:", error);
    }
  };

  const eliminarUsuario = async (id) => {
    try {
      await deleteDoc(doc(db, "Usuario", id));
      cargarDatos();
    } catch (error) {
      console.error("Error al eliminar:", error);
    }
  };

  useEffect(() => {
    cargarDatos();
    // Habilita LayoutAnimation en Android
    if (Platform.OS === "android") {
      if (UIManager.setLayoutAnimationEnabledExperimental) {
        UIManager.setLayoutAnimationEnabledExperimental(true);
      }
    }
  }, []);

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* 🔹 Tarjeta del formulario */}
        <View style={styles.formWrapper}>
          <FormularioUsuario cargarDatos={cargarDatos} />
        </View>
        {usuarios.map((usuario) => {
          const isExpanded = expandedId === usuario.id;
          return (
            <View key={usuario.id} style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitle}>{usuario.Usuario}</Text>
                  <Text style={styles.cardSubtitle}>{usuario.rol}</Text>
                </View>
                <TouchableOpacity
                  style={styles.ellipsisButton}
                  onPress={() => {
                    LayoutAnimation.configureNext(
                      LayoutAnimation.Presets.easeInEaseOut
                    );
                    setExpandedId(isExpanded ? null : usuario.id);
                  }}
                >
                  <MoreVertical size={20} color="#6B7280" />
                </TouchableOpacity>
              </View>

              {isExpanded && (
                <View style={styles.expandedDetailsContainer}>
                  <View style={styles.cardActionRow}>
                    <TouchableOpacity
                      style={[styles.cardButton, styles.deleteButton]}
                      onPress={() => eliminarUsuario(usuario.id)}
                    >
                      <Trash2 size={16} color="#ffffffff" />
                      <Text
                        style={[styles.cardButtonText, styles.deleteButtonText]}
                      >
                        Eliminar
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              )}
            </View>
          );
        })}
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
    padding: 2,
    paddingBottom: 40,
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
  cardSubtitle: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 2,
  },
  ...cardStyles, // Expande los estilos de la tarjeta aquí
});

export default Usuario;
