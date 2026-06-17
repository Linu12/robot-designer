import { useState } from "react";
import {
    View,
    Text,
    TextInput,
    Pressable,
    StyleSheet,
    ScrollView,
} from "react-native";

export default function App() {
    const [name, setName] = useState("");
    const [color, setColor] = useState("yellow");
    const [robotType, setRobotType] = useState("wheel");

    const [camera, setCamera] = useState(false);
    const [ultrasonic, setUltrasonic] = useState(false);
    const [lineSensor, setLineSensor] = useState(false);

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>🤖 Robot Designer</Text>

            <Text style={styles.label}>Nazwa robota</Text>

            <TextInput
                style={styles.input}
                placeholder="np. RoboX"
                value={name}
                onChangeText={setName}
            />

            <Text style={styles.label}>Kolor robota</Text>



            <View style={styles.colors}>
                <Pressable
                    style={[styles.color, { backgroundColor: "red" }]}
                    onPress={() => setColor("red")}
                />

                <Pressable
                    style={[styles.color, { backgroundColor: "blue" }]}
                    onPress={() => setColor("blue")}
                />

                <Pressable
                    style={[styles.color, { backgroundColor: "green" }]}
                    onPress={() => setColor("green")}
                />
            </View>

            <Text style={styles.label}>Typ robota</Text>

            <View style={styles.typeContainer}>
                <Pressable
                    style={[
                        styles.typeButton,
                        robotType === "wheel" && styles.selectedType
                    ]}
                    onPress={() => setRobotType("wheel")}
                >
                    <Text>🚗 Kołowy</Text>
                </Pressable>

                <Pressable
                    style={[
                        styles.typeButton,
                        robotType === "track" && styles.selectedType
                    ]}
                    onPress={() => setRobotType("track")}
                >
                    <Text>🚜 Gąsienicowy</Text>
                </Pressable>
            </View>

            <Text style={styles.previewTitle}>Podgląd</Text>

            <View style={styles.head}>
                <View style={styles.eyes}>
                    <View style={styles.eye} />
                    <View style={styles.eye} />
                </View>
            </View>


            <View style={styles.robot}>

                {camera && (
                    <Text style={styles.camera}>
                        📷
                    </Text>
                )}

                <View style={styles.bodyContainer}>

                    <View style={styles.arm} />

                    <View
                        style={[
                            styles.body,
                            { backgroundColor: color }
                        ]}
                    >
                        {ultrasonic && (
                            <Text style={styles.sensor}>📡</Text>
                        )}
                    </View>

                    <View style={styles.arm} />

                </View>

                {lineSensor && (
                    <Text style={styles.lineSensor}>
                        ⚫
                    </Text>
                )}

                {robotType === "wheel" ? (
                    <View style={styles.wheels}>
                        <View style={styles.wheel} />
                        <View style={styles.wheel} />
                    </View>
                ) : (
                    <View style={styles.tracks}>
                        <View style={styles.track} />
                        <View style={styles.track} />
                    </View>
                )}

            </View>

            <Text style={styles.robotName}>
                {name || "Twój Robot"}
            </Text>


            <Text style={styles.label}>Wyposażenie</Text>

            <Pressable
                style={styles.option}
                onPress={() => setCamera(!camera)}
            >
                <Text>
                    {camera ? "✅" : "⬜"} Kamera
                </Text>
            </Pressable>

            <Pressable
                style={styles.option}
                onPress={() => setUltrasonic(!ultrasonic)}
            >
                <Text>
                    {ultrasonic ? "✅" : "⬜"} Czujnik ultradźwiękowy
                </Text>
            </Pressable>

            <Pressable
                style={styles.option}
                onPress={() => setLineSensor(!lineSensor)}
            >
                <Text>
                    {lineSensor ? "✅" : "⬜"} Czujnik linii
                </Text>
            </Pressable>
        </ScrollView>


    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        padding: 25,
        alignItems: "center",
        backgroundColor: "#f5f5f5",
    },

    title: {
        fontSize: 32,
        fontWeight: "bold",
        marginTop: 50,
        marginBottom: 30,
    },

    label: {
        alignSelf: "flex-start",
        fontSize: 18,
        marginTop: 15,
    },

    input: {
        width: "100%",
        borderWidth: 1,
        borderColor: "#ccc",
        backgroundColor: "#fff",
        padding: 12,
        borderRadius: 10,
        marginTop: 8,
    },

    colors: {
        flexDirection: "row",
        marginTop: 15,
        gap: 15,
    },

    color: {
        width: 50,
        height: 50,
        borderRadius: 25,
    },

    previewTitle: {
        marginTop: 40,
        marginBottom: 30,
        fontSize: 22,
        fontWeight: "bold",
    },

    robot: {
        marginTop: 20,
        alignItems: "center",
    },

    body: {
        width: 100,
        height: 100,
        borderRadius: 20,
    },

    wheels: {
        flexDirection: "row",
        gap: 60,
        marginTop: 10,
    },

    wheel: {
        width: 30,
        height: 30,
        backgroundColor: "black",
        borderRadius: 15,
    },

    robotName: {
        marginTop: 20,
        fontSize: 20,
        fontWeight: "600",
    },
    option: {
        width: "100%",
        padding: 15,
        backgroundColor: "#fff",
        borderRadius: 10,
        marginTop: 10,
    },

    camera: {
        fontSize: 32,
        marginBottom: 10,
    },

    sensor: {
        textAlign: "center",
        fontSize: 28,
        marginTop: 35,
    },

    lineSensor: {
        fontSize: 26,
        marginTop: 10,
    },

    head: {
        width: 80,
        height: 60,
        backgroundColor: "#d9d9d9",
        borderRadius: 15,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 5,
    },

    eyes: {
        flexDirection: "row",
        gap: 15,
    },

    eye: {
        width: 10,
        height: 10,
        backgroundColor: "black",
        borderRadius: 5,
    },

    bodyContainer: {
        flexDirection: "row",
        alignItems: "center",
    },

    arm: {
        width: 40,
        height: 12,
        backgroundColor: "#888",
        borderRadius: 10,
    },
    typeContainer: {
        flexDirection: "row",
        gap: 10,
        marginTop: 10,
    },

    typeButton: {
        backgroundColor: "#fff",
        padding: 12,
        borderRadius: 10,
    },

    selectedType: {
        borderWidth: 2,
        borderColor: "dodgerblue",
    },
    tracks: {
        flexDirection: "row",
        gap: 20,
        marginTop: 10,
    },

    track: {
        width: 40,
        height: 20,
        backgroundColor: "#333",
        borderRadius: 10,
    },
});