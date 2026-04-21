import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';

const Card = ({ route }) => {
  const data = route.params.item;
  const dispatch = useDispatch();

  console.log(data);

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{data.symbol}</Text>
      <View style={styles.container}>
        <View style={styles.section}>
          <View>
            <Text style={styles.sectionTitle}>Price</Text>
          </View>
          <View>
            <Text>Last: {data.lastPrice}</Text>
            <Text>Open: {data.openPrice}</Text>
            <Text>High: {data.highPrice}</Text>
            <Text>Low: {data.lowPrice}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <View>
            <Text style={styles.sectionTitle}>Change</Text>
          </View>
          <View>
            <Text style={{ color: data.priceChange < 0 ? 'red' : 'green' }}>
              {data.priceChange} ({data.priceChangePercent}%)
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <View>
            <Text style={styles.sectionTitle}>Order Book</Text>
          </View>
          <View>
            <Text>
              Bid: {data.bidPrice} ({data.bidQty})
            </Text>
            <Text>
              Ask: {data.askPrice} ({data.askQty})
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <View>
            <Text style={styles.sectionTitle}>Volume</Text>
          </View>
          <View>
            <Text>Base: {data.volume}</Text>
            <Text>Quote: {data.quoteVolume}</Text>
            <Text>Avg: {data.weightedAvgPrice}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <View>
            <Text style={styles.sectionTitle}>Trades</Text>
          </View>
          <View>
            <Text>Count: {data.count}</Text>
            <Text>Last Qty: {data.lastQty}</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default Card;

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    backgroundColor: '#FFF',
    padding: 20,
    elevation: 2,
    borderRadius: 10,
  },
  card: {
    flex: 1,
    alignSelf: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    alignSelf: 'center',
    color: 'rgba(108, 108, 108, 0.93)',
  },
  section: {
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    gap: 20,
  },
  sectionTitle: {
    color: '#2f86ff',
    fontSize: 17,
    marginBottom: 2,
    fontWeight: '500',
  },
  button: {
    alignItems: 'center',
    marginTop: 20,
  },
  buttontxt: {
    fontWeight: '600',
    fontSize: 20,
    backgroundColor: '#248effe9',
    color: '#FFF',
    paddingVertical: 2,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
});
