import {createBottomTabNavigator} from '@react-navigation/bottom-tabs'
import {NavigationContainer} from '@react-navigation/native'
import {createNativeStackNavigator} from '@react-navigation/native-stack'
import GlassView from 'expo-glass-effect/build/GlassView'
import { useEffect, useState } from 'react'
import { View, Text, ScrollView, StyleSheet } from 'react-native'

// Debug-only tab navigator used to verify navigation renders inside the
// animated splash view. Safe to delete once debugging is done.
const DebugTab = createBottomTabNavigator()
const DebugStack = createNativeStackNavigator()

export function DebugTabScreenWithGlass({label}: {label: string}) {
  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
      }}>
        <GlassView glassEffectStyle='regular' style={{width: 100, height: 100, borderRadius: 12}} >
            <Text style={{color: '#000', fontSize: 24, fontWeight: 'bold'}}>
                {label}
            </Text>
        </GlassView>
    </View>
  )
}

export function DebugTabScreenWithDelayedGlass({label}: {label: string}) {
    const [showGlass, setShowGlass] = useState(false);
    useEffect(() => {
        setTimeout(() => {
            setShowGlass(true);
        }, 1000);
    }, []);

    return (
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#fff',
        }}>
          <GlassView glassEffectStyle={showGlass ? 'regular' : 'none'} style={{width: 100, height: 100, borderRadius: 12}} >
              <Text style={{color: '#000', fontSize: 24, fontWeight: 'bold'}}>
                  {label}
              </Text>
          </GlassView>
      </View>
    )
  }


export function DebugScrollScreen() {
  const items = Array.from({length: 40}, (_, i) => `Item ${i + 1}`)
  return (
    // contentInsetAdjustmentBehavior lets the content scroll under the
    // transparent header so the native scroll edge effect has something to blur.
    <ScrollView
      style={{flex: 1, backgroundColor: '#fff'}}
      contentInsetAdjustmentBehavior="automatic">
      {items.map(item => (
        <View
          key={item}
          style={{
            paddingVertical: 20,
            paddingHorizontal: 16,
            borderBottomWidth: StyleSheet.hairlineWidth,
            borderBottomColor: '#ccc',
          }}>
          <Text style={{color: '#000', fontSize: 18}}>{item}</Text>
        </View>
      ))}
    </ScrollView>
  )
}

// Wraps the scroll screen in a native stack so we can use the built-in iOS
// scroll edge effect (system blur) on top of the content.
function DebugScrollStack() {
  return (
    <DebugStack.Navigator>
      <DebugStack.Screen
        name="ListInner"
        component={DebugScrollScreen}
        options={{
          headerShown: true,
          headerTransparent: true,
          headerTitle: 'List',
          scrollEdgeEffects: {
            top: 'soft',
          },
        }}
      />
    </DebugStack.Navigator>
  )
}

function DebugTabNavigator() {
  return (
    <NavigationContainer>
      <DebugTab.Navigator screenOptions={{headerShown: false}}>
        <DebugTab.Screen name="List" component={DebugScrollStack} />

        <DebugTab.Screen name="One">
          {() => <DebugTabScreenWithGlass label="With GlassView" />}
        </DebugTab.Screen>
        <DebugTab.Screen name="Two">
          {() => <DebugTabScreenWithDelayedGlass label="With Delayed GlassView" />}
        </DebugTab.Screen>
        
      </DebugTab.Navigator>
    </NavigationContainer>
  )
}

export default DebugTabNavigator;