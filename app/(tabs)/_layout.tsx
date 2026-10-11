import { router, Tabs } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { Fontisto, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons'
import { Text, TouchableOpacity } from 'react-native'

const TabsLayout = () => {

  return (
    <>
      <Tabs  
        screenOptions={{
            headerShown: false,
            tabBarStyle: {
              backgroundColor: 'black',
              paddingTop: 5,
              paddingBottom: 10,
              marginBottom: 40,
              height:80
            },
            //tabBarShowLabel: false,
            tabBarLabelStyle: {
              fontSize: 12
            }
          }}
          >
          <Tabs.Screen
              name="index"
              // name="spin-wheel"
              options={{
                tabBarIcon: ({ focused }) => (
                  <Fontisto name="spinner-refresh" size={18} color={focused ? "blue" : "gray"} />
                ),
                title: 'Spin'
              }}
          />
          <Tabs.Screen
            name="manage-options"
            options={{
              tabBarIcon: ({ focused }) => (
                <Ionicons name="options" size={18} color={focused ? "blue" : "gray"} />
              ),
              title: 'Options'
            }}
          />
          <Tabs.Screen
              name="manage-wheels"
              options={{
                tabBarIcon: ({ focused }) => (
                  <MaterialCommunityIcons name="ship-wheel" size={18} color={focused ? "blue" : "gray"} />
                ),
                title: 'Wheels'
              }}
          />
           <Tabs.Screen
              name="settings"
              options={{
                tabBarIcon: ({ focused }) => (
                  <Ionicons name="settings" size={18} color={focused ? "blue" : "gray"} />
                ),
                title: 'Settings'
              }}
          />
      </Tabs>
      <StatusBar />
    </>
  )
    
}

export default TabsLayout