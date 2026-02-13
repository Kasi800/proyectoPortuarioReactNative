import { useState } from 'react';
import { Alert, Platform, ScrollView, StyleSheet } from 'react-native';
import { Button, Checkbox, Text, TextInput } from 'react-native-paper';
import api from '../src/services/api';

export default function AltaPuerto() {
  // Estado para el formulario basado en tu JSON de la API
  const [form, setForm] = useState({
    nombre: '',
    ciudad: '',
    pais: '',
    capacidad_teu: '',
    activo: false,
    fecha_inauguracion: '',
    profundidad_media: ''
  });

  const [loading, setLoading] = useState(false);

  // Helper para mostrar alert con fallback en web
  const showAlert = (title: string, message?: string) => {
    if (Platform.OS === 'web') {
      // window.alert funciona en la web (Expo web)
      window.alert(title + (message ? '\n\n' + message : ''));
    } else {
      Alert.alert(title, message);
    }
  };

  // Función para enviar los datos
  const handleSave = async () => {
    console.log('[AltaPuerto] handleSave called — form:', form);
    // Validación simple
    if (!form.nombre || !form.ciudad || !form.pais || !form.fecha_inauguracion || !form.capacidad_teu || !form.profundidad_media) {
      showAlert('Error', 'Por favor, rellena todos los campos.');
      return;
    }

    setLoading(true);
    try {
      // Usamos el endpoint para el alta
      await api.post('/puertos', form);
      
      showAlert('Éxito', 'Puerto guardado correctamente');
      
      // Limpiar formulario tras éxito
      setForm({ nombre: '', ciudad: '', pais: '', capacidad_teu: '', activo: false, fecha_inauguracion: '', profundidad_media: '' });
    } catch (error: any) {
      // El interceptor que creamos antes manejará el log,
      // aquí mostramos el error en consola y al usuario.
      console.error('[AltaPuerto] save error:', error);
      showAlert('Error', error?.mensaje || 'No se pudo guardar el puerto');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text variant="headlineSmall" style={styles.title}>Nuevo Puerto</Text>
      
      <TextInput
        label="Nombre Completo"
        value={form.nombre}
        onChangeText={(text) => setForm({ ...form, nombre: text })}
        style={styles.input}
        mode="outlined"
        placeholder="Ej: Puerto de Algeciras"
        outlineColor="#6200ee"
        activeOutlineColor="#6200ee"
      />

      <TextInput
        label="Fecha de Inauguración (AAAA-MM-DD)"
        value={form.fecha_inauguracion}
        onChangeText={(text) => setForm({ ...form, fecha_inauguracion: text })}
        style={styles.input}
        mode="outlined"
        placeholder="2020-01-01"
        outlineColor="#6200ee"
        activeOutlineColor="#6200ee"
      />

      <TextInput
        label="Ciudad"
        value={form.ciudad}
        onChangeText={(text) => setForm({ ...form, ciudad: text })}
        style={styles.input}
        mode="outlined"
        placeholder="Ej: Algeciras"
        outlineColor="#6200ee"
        activeOutlineColor="#6200ee"
      />

      <TextInput
        label="País"
        value={form.pais}
        onChangeText={(text) => setForm({ ...form, pais: text })}
        style={styles.input}
        mode="outlined"
        placeholder="Ej: España"
        outlineColor="#6200ee"
        activeOutlineColor="#6200ee"
      />

      <TextInput
        label="Capacidad (TEU)"
        value={form.capacidad_teu}
        onChangeText={(text) => setForm({ ...form, capacidad_teu: text })}
        style={styles.input}
        mode="outlined"
        placeholder="Ej: 100000"
        outlineColor="#6200ee"
        activeOutlineColor="#6200ee"
      />

      <TextInput
        label="Profundidad Media (m)"
        value={form.profundidad_media}
        onChangeText={(text) => setForm({ ...form, profundidad_media: text })}
        keyboardType="decimal-pad"
        style={styles.input}
        mode="outlined"
        placeholder="Ej: 15.5"
        outlineColor="#6200ee"
        activeOutlineColor="#6200ee"
      />

      <Checkbox.Item
        label="Estado Activo"
        status={form.activo ? 'checked' : 'unchecked'}
        onPress={() => setForm({ ...form, activo: !form.activo })}
        color="#6200ee"
        labelStyle={{ color: '#000' }}
      />

      <Button 
        mode="contained" 
        onPress={handleSave} 
        loading={loading}
        disabled={loading}
        icon="content-save"
        style={styles.button}
      >
        Guardar Puerto
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    marginBottom: 20,
    color: '#6200ee',
    fontWeight: 'bold',
  },
  input: {
    marginBottom: 12,
  },
  button: {
    marginTop: 10,
    paddingVertical: 5,
  },
});