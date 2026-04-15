import { useEffect, useState } from 'react';
import { ActivityIndicator, TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import ModalTabsNavigator from './ModalTabsNavigator';
import ScrollTabsNavigator from './ScrollTabsNavigator';
import HomeScreen from '../screens/HomeScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import FormScreen from '../screens/FormScreen';
import ListScreen from '../screens/ListScreen';
import { auth } from '../services/firebase';

const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

function AbasScreen() {
    return <ModalTabsNavigator/>;
}

function ScrollScreen() {
        return <ScrollTabsNavigator/>;
}

function DrawerContentScreen() {
    const handleLogout = async () => {
        try {
            await signOut(auth);
        } catch (error) {
            console.log('Erro ao sair:', error.message);
        }
    };

    return (
        <Drawer.Navigator
            screenOptions={{
                headerRight: () => (
                    <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
                        <Text style={styles.logoutButtonText}>Sair</Text>
                    </TouchableOpacity>
                ),
            }}
        >
            <Drawer.Screen name="Home" component={HomeScreen} />
            <Drawer.Screen name="Modal" component={AbasScreen} />
            <Drawer.Screen name="Scroll" component={ScrollScreen} />
            <Drawer.Screen name="Novo Aluguel" component={FormScreen} />
            <Drawer.Screen name="Lista de Alugueis" component={ListScreen} />
        </Drawer.Navigator>
    );
}

function AuthStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Login' }} />
            <Stack.Screen
                name="Register"
                component={RegisterScreen}
                options={{ title: 'Cadastro' }}
            />
        </Stack.Navigator>
    );
}

export default function AppNavigator() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#111827" />
                <Text style={styles.loadingText}>Verificando autenticacao...</Text>
            </View>
        );
    }

    return (
        <NavigationContainer>
            {user ? <DrawerContentScreen /> : <AuthStack />}
        </NavigationContainer>
    );
}

const styles = StyleSheet.create({
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f8fafc',
    },
    loadingText: {
        marginTop: 10,
        color: '#1f2937',
    },
    logoutButton: {
        marginRight: 12,
        backgroundColor: '#111827',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 6,
    },
    logoutButtonText: {
        color: '#ffffff',
        fontWeight: '600',
    },
});