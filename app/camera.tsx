import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Button } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as MediaLibrary from 'expo-media-library';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [cameraRef, setCameraRef] = useState<any>(null);
  const [cameraType, setCameraType] = useState<'back' | 'front'>('back');

  if (!permission) {
    return <View />;
  }

  if (permission.granted === false) {
    return (
      <View style={styles.permissao}>
        <Text style={styles.message}>
          Você precisa de permissão para visualizar a câmera.
        </Text>
        <Button onPress={requestPermission} title="Conceder permissão" />
      </View>
    );
  }

  async function salvarFoto(photo: any) {
    const permissaoMedia = await MediaLibrary.requestPermissionsAsync();

    if (permissaoMedia.status === 'granted') {
      await MediaLibrary.createAssetAsync(photo.uri);
    }

    router.replace({
      pathname: '/(tabs)',
      params: { foto: photo.uri },
    });
  }

  async function tirarFoto() {
    if (cameraRef !== null) {
      const photo = await cameraRef.takePictureAsync();
      salvarFoto(photo);
    }
  }

  async function escolherDaGaleria() {
    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      quality: 1,
    });

    if (result.canceled === false) {
      salvarFoto({
        uri: result.assets[0].uri,
      });
    }
  }

  function trocarCamera() {
    if (cameraType === 'back') {
      setCameraType('front');
    } else {
      setCameraType('back');
    }
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        ref={(ref) => setCameraRef(ref)}
        facing={cameraType}
      >
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={trocarCamera}>
            <Text style={styles.buttonText}>Trocar Câmera</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button} onPress={tirarFoto}>
            <Text style={styles.buttonText}>Capturar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button} onPress={escolherDaGaleria}>
            <Text style={styles.buttonText}>Galeria</Text>
          </TouchableOpacity>
        </View>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    flex: 1,
    backgroundColor: 'transparent',
    flexDirection: 'row',
    justifyContent: 'space-between',
    margin: 20,
  },
  button: {
    alignSelf: 'flex-end',
    alignItems: 'center',
    padding: 12,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 10,
  },
  buttonText: {
    fontSize: 16,
    color: 'white',
  },
  permissao: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  message: {
    textAlign: 'center',
    marginBottom: 20,
  },
});