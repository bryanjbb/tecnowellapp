import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export const tableStyles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    alignItems: "center",
    backgroundColor: "#fefefe",
  },
  titulo: {
    fontSize: 28,
    fontWeight: "400",
    marginBottom: 25,
    color: "#12323b",
    textAlign: "center",
    width:  - 40,
  },
  table: {
    backgroundColor: "#fff",
    borderRadius: 20,
    overflow: "hidden",
    width: 800,
    borderWidth: 1,
    borderColor: "#e3e8ee",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 4,
  },
  header: {
    flexDirection: "row",
    backgroundColor: "#eff5fe",
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  headerText: {
    fontWeight: "800",
    fontSize: 17,
    textAlign: "center",
    color: "#12323b",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 18,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f2f5",
  },
  rowEven: { backgroundColor: "#fafcff" },
  rowOdd: { backgroundColor: "#ffffff" },
  cell: {
    fontSize: 17,
    textAlign: "center",
    color: "#2c3e50",
    fontWeight: "500",
    justifyContent: "center",
    alignItems: "center",
  },
  cellImage: { width: 90, height: 75, borderRadius: 5 },
  noImageText: { fontSize: 12, color: "#666", textAlign: "center" },
  editButton: {
    backgroundColor: "#1e90ff",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginLeft: 8,
  },
  deleteButton: {
    backgroundColor: "#ff0000ff",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginLeft: 8,
  },
});


  
