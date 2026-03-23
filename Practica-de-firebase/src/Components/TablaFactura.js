import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const screenWidth = Dimensions.get("window").width;

const TablaFactura = ({ facturas, eliminarFactura }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>GESTIÓN DE FACTURAS</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.table}>
          {/* 🔹 Encabezado */}
          <View style={styles.header}>
            <Text style={[styles.headerText, { flex: 1.2 }]}>Agente</Text>
            <Text style={[styles.headerText, { flex: 1 }]}>Contrato</Text>
            <Text style={[styles.headerText, { flex: 1 }]}>Monto</Text>
            <Text style={[styles.headerText, { flex: 1 }]}>Cuotas</Text>
            <Text style={[styles.headerText, { flex: 0.8 }]}>Acciones</Text>
          </View>

          {/* 🔹 Filas de datos */}
          {facturas.map((factura, index) => (
            <View
              key={factura.id}
              style={[
                styles.row,
                index % 2 === 0 ? styles.rowEven : styles.rowOdd,
              ]}
            >
              <Text style={[styles.cell, { flex: 1.2 }]}>{factura.Agente}</Text>
              <Text style={[styles.cell, { flex: 1 }]}>{factura.Contrato}</Text>
              <Text style={[styles.cell, { flex: 1 }]}>
                C$ {factura.Monto_Decimal}
              </Text>
              <Text style={[styles.cell, { flex: 1 }]}>{factura.cuotas}</Text>

              <View style={[styles.cell, { flex: 0.8 }]}>
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => eliminarFactura(factura.id)}
                  activeOpacity={0.8}
                >
                  <MaterialIcons name="delete" size={20} color="#ffffffff" />
                  <Text style={styles.deleteText}></Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};


export default TablaFactura;
