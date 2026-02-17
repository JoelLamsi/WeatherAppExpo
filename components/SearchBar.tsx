import { useEffect, useState } from "react"
import { View, StyleSheet, TextInput } from "react-native"

type SearchBarProps = {
    value: string
    onChange: (text: string) => void
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
    return (
        <View style={styles.container}>
            <TextInput style={styles.input}
                placeholder='Enter ciy (e.g. Oulu)'
                value={value}
                onChangeText={onChange} />
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    padding: 10,
    borderRadius: 8,
    backgroundColor: "white",
    marginBottom: 5,
  },
});