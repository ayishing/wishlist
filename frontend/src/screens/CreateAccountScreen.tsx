import { useState } from "react";
import { Button, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import LoginScreen from "./LoginScreen";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types"

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

function CreateAccount() {
    const navigation = useNavigation<NavigationProp>();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    function validateForm(name: string, email: string, password: string): string | null {

        // 1. Name validation
        if (!name.trim()) {
            return "Please enter your beautiful name";
        }

        const namePattern = /^[a-zA-Z][a-zA-Z\s'-]*$/;

        if (!namePattern.test(name.trim())) {
            return "Please enter a valid name";
        }

        if (name.trim().length < 2) {
            return "Name must contain at least 2 characters";
        }

        // 2. Email validation
        if (!email.trim()) {
            return "Please enter your email";
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.trim())) {
            return "Please enter a valid email address";
        }

        // 3. Password validation
        if (!password) {
            return "Please create a password";
        }

        if (password.length < 8) {
            return "Password must contain at least 8 characters";
        }

        return null;
    }
    async function handleCreateAccount() {

    const validationError = validateForm(name, email, password);

    if (validationError) {
        setError(validationError);
        return;
    }

    setError("");

    try {
        const response = await fetch("http://localhost:3000/api/auth/createuser", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                email,
                password
            })
        });

        const data = await response.json();

        if (!response.ok) {
            setError(data.message);
            return;
        }

        console.log(data);

    } catch (error) {
        setError("Unable to connect to the server. Please try again.");
    }
}
    return (
        <View style={styles.Container}>
            <Text style={styles.heading}>Create Your Account</Text>
            <Text>Make your Wishlist and we ill notify when we get a big deal</Text>
            <Text>Enter Your Name</Text>
            <TextInput style={styles.inputbar} placeholder="John Cena" value={name} onChangeText={setName} />
            <Text>Enter Your Email</Text>
            <TextInput style={styles.inputbar} placeholder="Eg:yourname@example.com" value={email} onChangeText={setEmail} />
            <Text>Create a password</Text>
            <TextInput style={styles.inputbar} placeholder="Create a strong password" value={password} onChangeText={setPassword} secureTextEntry />
            <Pressable onPress={handleCreateAccount} style={({ pressed }) => [
                styles.button,
                { opacity: pressed ? 0.7 : 1 }
            ]}>
                <Text style={styles.buttontext}>Create Account</Text>
            </Pressable>
            {error ? (
                <Text style={styles.errorText}>
                    {error}
                </Text>
            ) : null}
            <Pressable onPress={() => navigation.navigate("Login")}>
                <Text>already have an account? Login In</Text>
            </Pressable>
        </View>
    )
}


const styles = StyleSheet.create({
    Container: {
        backgroundColor: 'white',
        flex: 1,
        padding: 10,
        fontFamily: "poppins",

    },
    heading: {
        color: 'red',
        fontSize: 26

    },
    button: {
        height: 30,
        backgroundColor: 'red',
        verticalAlign: 'middle',

    },
    buttontext: {
        color: 'white',
        textAlign: 'center',
        verticalAlign: 'middle'

    },
    inputbar: {
        borderWidth: 1,
        borderColor: 'black',
    },
    errorText: {
        fontSize: 20,
        color:'red',
    }
})


export default CreateAccount