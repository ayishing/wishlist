import { View, Text, Button } from "react-native";

function HomeScreen(){
    const listCount = 0
    if (listCount === 0){
    return(
        <View>
            <Text>Currently your wishlist is empty</Text>
            <Button title="Create List"/>
        </View>
    );
}
    else {
        return(
        <View>
            <Button title="Create new List"/>
        </View>);
    }
}
export default HomeScreen;