import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'

const RootLayout = () => {

  return (
    <>
      <Stack 
        screenOptions={{
          headerShown: false
        //   headerStyle: {
        //   backgroundColor: '#6393a6'
        // },
        //  headerTitleAlign: 'center'
        }}
      >
        <Stack.Screen 
          name='(tabs)' 
        />
        {/* <Stack.Screen
          name='index'
        /> */}
        <Stack.Screen
          name='select-spin-sounds'
        />
        <Stack.Screen
          name='select-result-sounds'
        />
        <Stack.Screen
          name='select-result-voice'
        />
        <Stack.Screen
          name='general-settings'
        />
        <Stack.Screen
          name='about'
        />
      </Stack>
      <StatusBar />
    </>
  )
    
}

export default RootLayout
