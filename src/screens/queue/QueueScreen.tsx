import { StyleSheet, View } from "react-native";
import React from "react";
import Header from "../../components/header/Header";
import { SafeAreaView } from "react-native-safe-area-context";
import QueueLayout from "../../layouts/queue/QueueLayout";

const QueueScreen = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Queue Management" />
      <View style={styles.mainContainer}>
        <QueueLayout />
      </View>
    </SafeAreaView>
  );
};

export default QueueScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  mainContainer: {
    flex: 1,                
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
});
