import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Image, View } from 'react-native';
import  {Button}  from '@/components/Button';
import { Input } from '@/components/Input';

export default function Home() {
  return (
    <View style={styles.container}>
      <Image style={styles.logo} source={require("@/images/logo.png")} />
      <Input placeholder='Digite o nome' />
      <Button onPress={() => console.log('entrar')} title= "Entrar"/>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#8bd6a8ff',
    alignItems: 'center',
    paddingTop: 62,
    padding: 23
  },
  text: {
    fontSize: 22,
    fontWeight: 700
  },
  logo: {
    height: 34,
    width: 134
  }
});
