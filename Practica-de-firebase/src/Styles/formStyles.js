import { StyleSheet } from 'react-native';


export const formStyles = StyleSheet.create({
  scrollContainer: {
    padding: 1, // 🔸 Espacio libre en los lados
    paddingBottom: 40,     // Espacio inferior
  },
  formWrapper: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 10,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    elevation: 3,
  },
}); 