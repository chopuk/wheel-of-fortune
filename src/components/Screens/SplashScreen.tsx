import { Image, StyleSheet, View } from 'react-native'

const splashScreen =  require('../../../assets/splashscreen/splash.jpg')

const SplashScreen = () => {

  return (
    <View style={styles.container}>
      <Image source={splashScreen} style={styles.imageStyle}/> 
    </View>
  )

}

export default SplashScreen

const styles = StyleSheet.create({
  container: {
    flex:1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor:'black' 
  },
  imageStyle: {
    width: 400,
    height: 600,
    resizeMode: 'cover'
  }
})