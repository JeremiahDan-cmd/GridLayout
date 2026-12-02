import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
} from 'react-native';

import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

const Stack = createNativeStackNavigator();

// Application items and their corresponding screens
const appItems = [
  {
    id: '1',
    name: 'Calls',
    icon: 'call',
    color: '#28CD41',
    message: 'Make calls from Here',
  },
  {
    id: '2',
    name: 'Camera',
    icon: 'camera',
    color: '#747478',
    message: 'Welcome to the camera app',
  },
  {
    id: '3',
    name: 'Messages',
    icon: 'chatbubble',
    color: '#28CD41',
    message: 'Welcome to your Messages',
  },
  {
    id: '4',
    name: 'Music',
    icon: 'musical-notes',
    color: '#FF375F',
    message: 'Welcome to the Music Selection Screen',
  },
  {
    id: '5',
    name: 'Photos',
    icon: 'flower',
    color: '#FF9500',
    message: 'Welcome to the Photos Screen',
  },
];

// Main screen containing the grid and row layouts
function HomeScreen({ navigation }) {
  const [isGrid, setIsGrid] = useState(true);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.card,
        isGrid ? styles.gridCard : styles.rowCard,
      ]}
      activeOpacity={0.7}
      onPress={() =>
        navigation.navigate('Details', {
          name: item.name,
          icon: item.icon,
          color: item.color,
          message: item.message,
        })
      }
    >
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: item.color },
          !isGrid && styles.smallIcon,
        ]}
      >
        <Ionicons
          name={item.icon}
          size={isGrid ? 44 : 26}
          color="white"
        />
      </View>

      <Text
        style={[
          styles.cardText,
          !isGrid && styles.rowText,
        ]}
      >
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView
      style={styles.container}
      edges={['bottom']}
    >
      <Text style={styles.heading}>My Applications</Text>

      <Text style={styles.subtitle}>
        Select an application to get started
      </Text>

      {/* Switch between row and grid layouts */}
      <View style={styles.toggleContainer}>
        <TouchableOpacity
          style={[
            styles.toggleButton,
            !isGrid && styles.activeToggle,
          ]}
          onPress={() => setIsGrid(false)}
        >
          <Ionicons
            name="list"
            size={20}
            color={!isGrid ? '#FFFFFF' : '#555555'}
          />
          <Text
            style={[
              styles.toggleText,
              !isGrid && styles.activeToggleText,
            ]}
          >
            Rows
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.toggleButton,
            isGrid && styles.activeToggle,
          ]}
          onPress={() => setIsGrid(true)}
        >
          <Ionicons
            name="grid"
            size={18}
            color={isGrid ? '#FFFFFF' : '#555555'}
          />
          <Text
            style={[
              styles.toggleText,
              isGrid && styles.activeToggleText,
            ]}
          >
            Grid
          </Text>
        </TouchableOpacity>
      </View>

      {/* FlatList displays the application items */}
      <FlatList
        key={isGrid ? 'grid' : 'rows'}
        data={appItems}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={isGrid ? 2 : 1}
        columnWrapperStyle={
          isGrid ? styles.gridRow : undefined
        }
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

// Dynamic screen displaying the selected application
function DetailScreen({ route }) {
  const { name, icon, color, message } = route.params;

  return (
    <SafeAreaView
      style={styles.detailContainer}
      edges={['bottom']}
    >
      <View
        style={[
          styles.detailIcon,
          { backgroundColor: color },
        ]}
      >
        <Ionicons
          name={icon}
          size={65}
          color="white"
        />
      </View>

      <Text style={styles.detailTitle}>{name}</Text>

      <Text style={styles.detailMessage}>
        {message}
      </Text>
    </SafeAreaView>
  );
}

// Navigation configuration
export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="dark" />

        <Stack.Navigator
          screenOptions={{
            headerStyle: {
              backgroundColor: '#FFFFFF',
            },
            headerTintColor: '#007AFF',
            headerTitleStyle: {
              fontWeight: 'bold',
              color: '#222222',
            },
            headerTitleAlign: 'center',
          }}
        >
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{
              title: 'Mobile Dashboard',
            }}
          />

          <Stack.Screen
            name="Details"
            component={DetailScreen}
            options={({ route }) => ({
              title: route.params.name,
              headerBackVisible: true,
            })}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
    paddingHorizontal: 16,
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#222222',
    marginTop: 22,
  },
  subtitle: {
    fontSize: 14,
    color: '#666666',
    marginTop: 5,
    marginBottom: 20,
  },
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: '#E3E3E8',
    borderRadius: 10,
    padding: 4,
    marginBottom: 20,
  },
  toggleButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    borderRadius: 8,
    gap: 8,
  },
  activeToggle: {
    backgroundColor: '#007AFF',
  },
  toggleText: {
    color: '#555555',
    fontWeight: '600',
  },
  activeToggleText: {
    color: '#FFFFFF',
  },
  listContainer: {
    paddingBottom: 20,
  },
  gridRow: {
    gap: 12,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 12,
    padding: 14,
    elevation: 3,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.12,
    shadowRadius: 4,
  },
  gridCard: {
    flex: 1,
    maxWidth: '50%',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 135,
  },
  rowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  iconContainer: {
    width: 76,
    height: 76,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  smallIcon: {
    width: 45,
    height: 45,
    borderRadius: 10,
  },
  cardText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222222',
    marginTop: 10,
  },
  rowText: {
    marginTop: 0,
    marginLeft: 15,
  },
  detailContainer: {
    flex: 1,
    backgroundColor: '#F2F2F7',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
  },
  detailIcon: {
    width: 110,
    height: 110,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 25,
  },
  detailTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 15,
  },
  detailMessage: {
    fontSize: 20,
    color: '#444444',
    textAlign: 'center',
  },
});