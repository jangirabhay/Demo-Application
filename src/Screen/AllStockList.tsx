import { StyleSheet, Text } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import PrintList from '../Component/PrintList';

const AllStockList = ({ route }) => {
  const data = route.params.data;

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Text style={styles.heading}>All Stock List</Text>
      <PrintList data={data} />
    </SafeAreaView>
  );
};

export default AllStockList;

const styles = StyleSheet.create({
  heading: {
    alignSelf: 'center',
    fontSize: 20,
    fontWeight: '500',
  },
});
