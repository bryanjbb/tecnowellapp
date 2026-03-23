import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Dimensions } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const screenWidth = Dimensions.get("window").width;

const TablaModelo = ({ modelos, eliminarModelo, editarModelo }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Modelos</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.table}>
          {/* Encabezado */}
          <View style={styles.header}>
            <Text style={[styles.headerText, { flex: 1 }]}>Imagen</Text>
            <Text style={[styles.headerText, { flex: 1 }]}>Color</Text>
            <Text style={[styles.headerText, { flex: 1 }]}>Medida</Text>
            <Text style={[styles.headerText, { flex: 1 }]}>Modelo</Text>
            <Text style={[styles.headerText, { flex: 1 }]}>Nombre</Text>
            <Text style={[styles.headerText, { flex: 0.8 }]}>Acciones</Text>
          </View>

          {/* Filas */}
          {modelos.map((modelo, index) => (
            <View
              key={modelo.id}
              style={[
                styles.row,
                index % 2 === 0 ? styles.rowEven : styles.rowOdd,
              ]}
            >
              <View style={[styles.cell, { flex: 1 }]}>
                {modelo.Imagen ? (
                  <Image source={{ uri: modelo.Imagen }} style={styles.cellImage} />
                ) : (
                  <Text style={styles.noImageText}>Sin imagen</Text>
                )}
              </View>
              <Text style={[styles.cell, { flex: 1 }]}>{modelo.Color}</Text>
              <Text style={[styles.cell, { flex: 1 }]}>{modelo.Medida}</Text>
              <Text style={[styles.cell, { flex: 1 }]}>{modelo.Modelo}</Text>
              <Text style={[styles.cell, { flex: 1 }]}>{modelo.Nombre}</Text>

              <View style={[styles.cell, { flex: 0.8, flexDirection: "row", justifyContent: "space-around" }]}>
                <TouchableOpacity
                  style={styles.editButton}
                  onPress={() => editarModelo(modelo)}
                  activeOpacity={0.8}
                >
                  <MaterialIcons name="edit" size={20} color="#ffffffff" />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => eliminarModelo(modelo.id)}
                  activeOpacity={0.8}
                >
                  <MaterialIcons name="delete" size={20} color="#ffffffff" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};


export default TablaModelo;
