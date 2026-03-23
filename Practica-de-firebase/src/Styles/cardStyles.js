import { StyleSheet } from 'react-native';



export const cardStyles = StyleSheet.create({
  // Estilo de la tarjeta principal
  card: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 0,
    borderWidth: 0.5,
    borderColor: '#transparent',
  },
  // Contenedor de la imagen 
  cardImage: {
    width: '100%',
    height: 140,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  cardImagePlaceholder: {
    width: '100%',
    height: 140,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Cabecera de la tarjeta (Título y botón de expandir)
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000ff',
    flex: 1, // Permite que el título ocupe el espacio y haga wrap
  },
  ellipsisButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f7f8f8ff',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  // Contenedor de detalles expandidos
  expandedDetailsContainer: {
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  detailLabel: { 
    color: '#717171ff', 
    fontSize: 13,
  },
  detailValue: { 
    color: '#000000ff', 
    fontSize: 13, 
    fontWeight: '500',
    },
  // Fila de acciones (Botones)
  cardActionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderColor: '#E5E7EB',
  },
  cardButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
    marginLeft: 8,
  },
  cardButtonText: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 6,
  },
  // Botón de Eliminar
  deleteButton: {
    backgroundColor: '#ff5555ff',
    marginRight: 15,
  },
  deleteButtonText: {
    color: '#ffffffff',
    paddingRight: 4,
  },
  // Botón de Editar
  editButton: {
    backgroundColor: '#1e90ff',
    paddingLeft: 20,
    paddingRight: 20,
    marginRight: 5,
  },
  editButtonText: {
    color: '#ffffff',
  },
});