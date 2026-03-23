import React, { useState } from "react";
import { 
  View, 
  TextInput, 
  Button, 
  StyleSheet, 
  Text, 
  TouchableOpacity, 
  Image, 
  Alert 
} from "react-native";
import { db } from "../database/firebaseconfig";
import { collection, addDoc } from "firebase/firestore";
import * as ImagePicker from "expo-image-picker";
// Importar FileSystem (aunque no se usa directamente para Base64, es común en este tipo de archivos)
import * as FileSystem from "expo-file-system"; 

const FormularioServicio = ({ cargarDatos }) => {
  const [nombre, setNombre] = useState("");
  const [monto, setMonto] = useState("");
  const [imagen, setImagen] = useState(null); // URI para la previsualización
  const [imagenBase64, setImagenBase64] = useState(null); // Base64 para guardar en Firebase
  const [comentario, setComentario] = useState("");

  // Seleccionar imagen desde galería y convertir a Base64
  const seleccionarImagen = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permisos necesarios", "Se necesitan permisos para acceder a la galería");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
      base64: true, // ¡Importante! Pide a Expo que devuelva el contenido en Base64
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      const base64 = result.assets[0].base64;
      
      // 1. Guardar el URI para la previsualización local
      setImagen(uri); 
      
      // 2. Guardar el Base64 con el prefijo "data:image/jpeg;base64," para Firebase
      setImagenBase64(`data:image/jpeg;base64,${base64}`); 
    }
  };

  // Guardar datos en Firebase con la imagen en Base64
  const guardarServicio = async () => {
    if (!nombre || !monto) {
      // Usamos Alert de RN, no el alert() de JS que puede dar problemas en el iframe
      Alert.alert("Campos vacíos", "Por favor complete Nombre y Monto.");
      return;
    }

    try {
      await addDoc(collection(db, "Servicio"), {
        Nombre: nombre,
        // Aseguramos que Monto sea un número antes de guardar, si es posible
        Monto: parseFloat(monto) || 0, 
        Imagen: imagenBase64 || "", // Guardamos el Base64 directamente
        Comentario: comentario,
        fechaCreacion: new Date(),
      });

      Alert.alert("Éxito", "Servicio registrado correctamente");
      // Limpiar estados
      setNombre("");
      setMonto("");
      setImagen(null);
      setImagenBase64(null);
      setComentario("");
      cargarDatos && cargarDatos();
    } catch (error) {
      console.error("Error al registrar servicio:", error);
      Alert.alert("Error", "No se pudo registrar el servicio.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Registro de Servicio</Text>

      <TextInput
        style={styles.input}
        placeholder="Nombre"
        value={nombre}
        onChangeText={setNombre}
      />

      <TextInput
        style={styles.input}
        placeholder="Monto"
        value={monto}
        onChangeText={setMonto}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Comentario"
        value={comentario}
        onChangeText={setComentario}
        multiline
      />

      <TouchableOpacity style={styles.imageButton} onPress={seleccionarImagen}>
        <Text style={styles.imageButtonText}>Seleccionar Imagen</Text>
      </TouchableOpacity>

      {/* La previsualización usa el URI local */}
      {imagen && <Image source={{ uri: imagen }} style={styles.imagePreview} />} 

      <Button title="Guardar" onPress={guardarServicio} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 1 },
  titulo: { fontSize: 22, fontWeight: "bold", marginBottom: 10,  },
  input: { borderWidth: 1, borderColor: "#ccc", marginBottom: 10, padding: 10 },
  imageButton: {
    backgroundColor: "#1e90ff", // Cambiado a un color más vibrante como en FormularioModelo
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
  },
  imageButtonText: { color: "white", textAlign: "center", fontSize: 16 },
  imagePreview: {
    width: 200,
    height: 150,
    borderRadius: 5,
    marginBottom: 10,
    alignSelf: "center", // Centrado como en FormularioModelo
  },
  // buttonContainer no es necesario si solo hay un botón
});

export default FormularioServicio;