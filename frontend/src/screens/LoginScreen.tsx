import { useState } from "react"
import { TextInput, Text, View, Pressable } from "react-native"

function LoginScreen() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    function validateForm(email: string, password: string): string | null {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

        if (!email.trim()) {
            return "Please enter your email";
        }

        if (!emailPattern.test(email.trim())) {
            return "Please enter a valid email address";
        }

        // 3. Password validation
        if (!password) {
            return "Please enter a password";
        }

        return null;

    }
    async function handleLogin() {
        const validateError = validateForm(email, password)
        if (validateError) {
            setError(validateError);
            return
        }
        setError("");

        try{const response = await fetch("http://localhost:3000/api/auth/loginuser", {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        })
    }catch(error){
        setError("unable to connect to the network")
    }
    }
    return (
        <View>
            <Text>Login to your Account</Text>
            <Text>Enter your Email</Text>
            <TextInput placeholder="Eg:myname@gmail.com" value={email} onChangeText={setEmail} />
            <Text>Enter your Password</Text>
            <TextInput placeholder="**********" value={password} onChangeText={setPassword} />
            <Pressable onPress={handleLogin}>
                <Text>Login</Text>
            </Pressable>
            {error ? (
                <Text>
                    {error}
                </Text>
            ) : null}
        </View>
    )
}

export default LoginScreen