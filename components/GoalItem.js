import { View, StyleSheet, Text, Pressable, Modal } from "react-native";

function GoalItem({ text, onDeleteItem, id, visible }) {
  return (
    <Modal visible={visible} animationType="slide">
      <View style={styles.goalItem}>
        <Pressable
          android_ripple={{ color: "#dddddd" }}
          onPress={onDeleteItem.bind(this, id)}
          style={({ pressed }) => pressed && styles.pressedItem}
        >
          <Text style={styles.goalText}>{text}</Text>
        </Pressable>
      </View>
    </Modal>
  );
}
export default GoalItem;

const styles = StyleSheet.create({
  goalItem: {
    margin: 8,
    borderRadius: 6,
    backgroundColor: "#5e0acc",
  },
  goalText: {
    padding: 8,
    color: "white",
  },
  pressedItem: {
    opacity: 0.5,
  },
});
