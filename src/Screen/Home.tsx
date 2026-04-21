import {
  ActivityIndicator,
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import PrintList from '../Component/PrintList';
const Home = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState('');
  const [show, setShowList] = useState(search.length > 0);
  const [isLoading, setIsLoading] = useState(false);
  const user = useSelector(state => state.user);
  const navigation = useNavigation();
  useEffect(() => {
    setIsLoading(true);
    const getData = async () => {
      try {
        const response = await fetch(
          'https://api4.binance.com/api/v3/ticker/24hr',
        );
        const res = await response.json();
        setData(res);
      } catch (error) {
        Alert.alert('Error', 'Network issue');
      } finally {
        setIsLoading(false);
      }
    };
    getData();
  }, []);

  useEffect(() => {
    if (search.length > 0) {
      setShowList(true);
    } else {
      setShowList(false);
    }
  }, [search]);

  const searchList = data.filter(item =>
    item.symbol.toLowerCase().startsWith(search.toLowerCase()),
  );

  const limited = [...data].slice(0, 10);
  const RowSelection = ({ label, value }) => {
    return (
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Text style={styles.label}>{label} : </Text>
        <Text style={styles.value}>{value}</Text>
      </View>
    );
  };
  return (
    <View style={styles.container}>
      <SafeAreaView />
      <View style={styles.headingContainer}>
        <View>
          <Text style={styles.greeting}>
            Hello,
            <Text style={styles.userName}>
              {user.name} {user.surname}!
            </Text>
          </Text>
        </View>
      </View>
      <View>
        <TextInput
          placeholder="search stock by symbol [ex. AVAX]"
          placeholderTextColor={'gray'}
          value={search}
          onChangeText={setSearch}
          returnKeyType="done"
          style={styles.inputField}
        />

        {show && (
          <View style={styles.suggestionField}>
            <FlatList
              data={[...searchList].slice(0, 50)}
              keyExtractor={(_, index) => String(index)}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate('Card', { item });
                    setShowList(false);
                    setSearch('');
                  }}
                  style={styles.suggestionButton}
                >
                  <Text style={styles.suggestiontxt}>{item.symbol}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        )}

        <View style={styles.body}>
          <Text style={{ color: '#484848', fontWeight: '600' }}>
            Top 10 Stock
          </Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('AllStockList', { data })}
          >
            <Text style={{ color: '#3a7dfb', fontWeight: '600' }}>See All</Text>
          </TouchableOpacity>
        </View>
      </View>
      {isLoading ? (
        <View
          style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
        >
          <ActivityIndicator size={'large'} color={'#3c3c3c'} />
        </View>
      ) : (
        <View style={styles.stockContainer}>
          <PrintList data={limited} />
        </View>
      )}
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  likeList: {
    right: 20,
    alignItems: 'center',
  },
  likeListIcon: {
    fontSize: 30,
  },
  stockContainer: {
    flex: 1,
    marginHorizontal: '2%',
  },
  stockCard: {
    margin: '2%',
    backgroundColor: '#FFF',
    elevation: 2,
    padding: '5%',
    borderRadius: 10,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    margin: 10,
  },

  userName: {
    fontWeight: 'normal',
  },
  label: {
    fontWeight: '700',
  },
  value: {
    fontWeight: 'normal',
  },
  inputField: {
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 5,
    padding: 10,
    margin: 10,
    color: 'black',
  },
  suggestionField: {
    top: -7,
    maxHeight: 200,
    borderWidth: 0.8,
    marginHorizontal: 10,
    borderRadius: 5,
  },
  suggestionButton: {
    marginHorizontal: 10,
    marginVertical: 3,
    backgroundColor: '#FFF',
    paddingVertical: 10,
    borderRadius: 10,
  },
  suggestiontxt: {
    fontSize: 17,
    fontWeight: '700',
    paddingLeft: '5%',
  },
  body: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 10,
    marginBottom: 10,
  },
  showMoreButton: {
    position: 'absolute',
    bottom: '5%',
    right: '6%',
  },
  favorite: {
    position: 'absolute',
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
