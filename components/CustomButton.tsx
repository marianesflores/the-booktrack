import { StyleSheet, Text, TouchableOpacity } from 'react-native';

type Props = {
  titulo: string;
  onPress: () => void;
};

export default function CustomButton({
  titulo,
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      style={styles.botao}
      onPress={onPress}
    >
      <Text style={styles.texto}>
        {titulo}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  botao: {
    backgroundColor: '#3E2723',
    padding: 14,
    borderRadius: 10,
    marginBottom: 20,
  },

  texto: {
    color: '#F4C9D6',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});