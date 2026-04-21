import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { addName, addSurname, isLogin } from '../Redux/Reducer/UserSlice';


const Login = () => {
  const dispatch = useDispatch();
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const navigation = useNavigation();
  const [loading, setLoading] = useState(true);
  const user = useSelector(state => state.user);
  const handleButtonPress = () => {
    if (name.length < 3 || surname.length < 3) {
      Alert.alert(
        'Error',
        'Name and surname must be at least 3 characters long',
      );
      return;
    }
    dispatch(addName(name));
    dispatch(addSurname(surname));
    dispatch(isLogin(true));
    navigation.replace('Home');
  };

  useEffect(() => {
    user.isLogin && navigation.replace('Home');
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }, []);
  return (
    <View style={{ flex: 1, justifyContent: 'center' }}>
      {loading ? (
        <View>
          <ActivityIndicator size="large" color="blue" />
        </View>
      ) : (
        <View>
          <Text style={styles.title}>Login</Text>
          <View>
            <Text style={styles.label}>Enter name</Text>
            <TextInput
              placeholder="ex. abhay"
              placeholderTextColor={'gray'}
              value={name}
              onChangeText={txt => setName(txt)}
              style={styles.inputField}
            />
          </View>
          <View>
            <Text style={styles.label}>Enter surname</Text>
            <TextInput
              placeholder="ex. jangid"
              placeholderTextColor={'gray'}
              value={surname}
              onChangeText={txt => setSurname(txt)}
              style={styles.inputField}
            />
          </View>
          <TouchableOpacity
            style={styles.buttonContainer}
            activeOpacity={0.8}
            onPress={handleButtonPress}
          >
            <Text style={styles.buttonText}>Continue</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    alignSelf: 'center',
    marginBottom: '5%',
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: '10%',
    marginTop: '2%',
  },
  inputField: {
    borderWidth: 1,
    borderColor: 'gray',
    paddingHorizontal: '3%',
    marginVertical: '2%',
    width: '80%',
    alignSelf: 'center',
    borderRadius: 10,
  },
  buttonContainer: {},
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
    backgroundColor: 'blue',
    paddingHorizontal: '5%',
    paddingVertical: '2%',
    borderRadius: 10,
    alignSelf: 'center',
    marginTop: '5%',
  },
});
