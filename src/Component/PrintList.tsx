import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';


const RowSelection = ({ label, value }) => (
  <View style={{ flexDirection: 'row', gap: 10 }}>
    <Text style={styles.label}>{label} : </Text>
    <Text style={styles.value}>{value}</Text>
  </View>
);

const PrintList = ({ data }) => {
  console.log('PrintList rendered', data);
  const navigation = useNavigation();
  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={data}
        keyExtractor={item => item.symbol}
        renderItem={({ item }) => (
          <View style={styles.stockCard}>
            <RowSelection label={'Symbol'} value={item?.symbol} />
            <RowSelection label={'PriceChange'} value={item?.priceChange} />
            <RowSelection
              label={'PriceChangePercent'}
              value={item?.priceChangePercent}
            />
            <RowSelection
              label={'WeightedAvgPrice'}
              value={item?.weightedAvgPrice}
            />
            <RowSelection label={'OpenPrice'} value={item?.openPrice} />
            <RowSelection label={'HighPrice'} value={item?.highPrice} />
            <RowSelection label={'LowPrice'} value={item?.lowPrice} />
            <TouchableOpacity
              style={styles.showMoreButton}
              activeOpacity={0.7}
              onPress={() => navigation.navigate('Card', { item })} 
            >
              <Text style={styles.showMoreButtontxt}>Show More</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};

export default PrintList;

const styles = StyleSheet.create({
  heaidng: {
    alignSelf: 'center',
    fontSize: 20,
    fontWeight: '500',
  },
  label: {
    fontWeight: '700',
  },
  value: {
    fontWeight: 'normal',
  },
  stockCard: {
    margin: '2%',
    backgroundColor: '#FFF',
    elevation: 2,
    padding: '5%',
    borderRadius: 10,
  },
  stockContainer: {
    flex: 1,
    marginHorizontal: '2%',
  },
  showMoreButton: {
    position: 'absolute',
    bottom: '5%',
    right: '6%',
  },
  showMoreButtontxt: {
    backgroundColor: 'rgba(47, 117, 188, 0.94)',
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 5,
    color: '#FFF',
    fontWeight: '500',
  },
});
