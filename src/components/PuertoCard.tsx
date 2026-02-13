import { StyleSheet } from 'react-native';
import { Avatar, Button, Card, IconButton, Text } from 'react-native-paper';

interface PuertoProps {
  id_puerto: number;
  nombre: string;
  ciudad: string;
  pais: string;
  activo: boolean;
  fecha_inauguracion: Date;
  onDelete: (id: number) => void;
}

export function PuertoCard({ id_puerto, nombre, ciudad, pais, activo, fecha_inauguracion, onDelete }: PuertoProps) {
  return (
    <Card style={styles.card} mode="elevated">
      {/* Cabecera con Avatar e Icono de Borrado */}
      <Card.Title
        title={nombre}
        titleVariant="titleLarge"
        left={(props) => (
          <Avatar.Image 
            {...props} 
            source={{ 
              uri: "https://klog.co/hubfs/vista-aerea-buque-carga-contenedor-carga-puerto%20%281%29.jpg"
            }} 
          />
        )}
        right={(props) => (
          <IconButton 
            {...props} 
            icon="delete-outline" 
            iconColor="#B00020" 
            onPress={() => onDelete(id_puerto)} 
          />
        )}
      />

      <Card.Content style={styles.content}>
        <Text variant="bodyMedium" numberOfLines={3} style={styles.bio}>
          Ciudad: {ciudad}
        </Text>
        <Text variant="bodyMedium" numberOfLines={3} style={styles.bio}>
          Pais: {pais}
        </Text>
        <Text variant="bodyMedium" numberOfLines={3} style={styles.bio}>
          Activo: {activo ? "Sí" : "No"}
        </Text>
        <Text variant="bodyMedium" numberOfLines={3} style={styles.bio}>
          Fecha de Inauguración: {fecha_inauguracion}
        </Text>
      </Card.Content>

      {/* Acciones adicionales (Opcional: Ver detalle o Editar) */}
      <Card.Actions>
        <Button mode="text" onPress={() => console.log('Ver más no hace nada', id_puerto)}>
          Ver más
        </Button>
      </Card.Actions>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    borderRadius: 12,
    backgroundColor: '#fff',
  },
  content: {
    marginTop: 8,
  },
  bio: {
    color: '#444',
    lineHeight: 20,
  }
});