import React from 'react';
import {  useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  useColorScheme,
  View,
  StyleSheet,
  Image,
  Button,
  TextInput,
  TouchableOpacity,
  Text,
  Animated,
  Alert,
} from 'react-native';

import {
  Colors
} from 'react-native/Libraries/NewAppScreen';

const GenreScreen = ({ navigation, route }) => {

    const [input, setInput] = useState('');
    const [numbers, setNumbers] = useState("");
    const [average, setAverage] = useState(null);
    const [min, setMin] = useState(null);
    const [max, setMax] = useState(null);
  
    const handleAddNumber = () => {
      if (input !== '' && !isNaN(parseFloat(input))) {
        if (numbers.length < 10) {
          setNumbers([...numbers, parseFloat(input)]);
          setInput('');
        } else {
          Alert.alert('Limit Reached', 'You can only enter up to 10 numbers.');
        }
      } else {
        Alert.alert('Invalid Input', 'Please enter a valid number.');
      }
    };
  
    const renderNumbers = () => {
  
      const renderedNumbers = [];
  
      for (let index = 0; index < numbers.length; index++) {
        const number = numbers[index];
        renderedNumbers.push(
          <Text key={index} style={styles.resultText}>
            Number {index + 1}: {number}
          </Text>
        );
      }
  
      return renderedNumbers;
    };
  
    const calculateAverage = () => {
      let total = 0;
      if (numbers.length > 0) {
  
        for (let index = 0; index < numbers.length; index++) {
          total = total + numbers[index];
        }
  
        let avg = total / numbers.length;
        setAverage(avg);
      } else {
        Alert.alert('No numbers to calculate average');
      }
    }
  
    const calculateMin = () => {
  
      if (numbers.length > 0) {
        let minValue = numbers[0];
  
        for (let i = 0; i < numbers.length; i++) {
          if (numbers[i] < minValue) {
            minValue = numbers[i];
          }
        }
  
        setMin(minValue);
  
      } else {
        Alert.alert('No numbers to calculate min');
      }
  
    }
  
    const calculateMax = () => {
      if (numbers.length > 0) {
        let maxValue = numbers[0];
  
        for (let i = 0; i < numbers.length; i++) {
          if (numbers[i] > maxValue) {
            maxValue = numbers[i];
          }
        }
  
        setMax(maxValue);
  
      } else {
        Alert.alert('No numbers to calculate max');
      }
    }
  
    return (
      <SafeAreaView>
        
        <ScrollView
          contentInsetAdjustmentBehavior="automatic"
          style={styles.buttonTextStyle}>
          <View
            style={styles.container}>
            <Text>Enter a number :</Text>
            <TextInput style={styles.input}
              keyboardType='numeric'
              value={input}
              onChangeText={(input) => setInput(input)} />
            <Button title='Add number' onPress={handleAddNumber} />
  
            <Text style={styles.resultText}>Numbers Entered:</Text>
            {renderNumbers()}
          </View>
  
          <View style={styles.buttonsContainer}>
            <Button title="Calculate Average" onPress={calculateAverage} />
            {average !== null && <Text>Average: {average.toFixed(2)}</Text>}
          </View>
  
          <View style={styles.buttonsContainer}>
            <Button title="Calculate Min" onPress={calculateMin} />
            {min !== null && <Text>Minimum value: {min}</Text>}
          </View>
  
          <View style={styles.buttonsContainer}>
            <Button title="Calculate Max" onPress={calculateMax} />
            {max !== null && <Text>Maximum value: {max}</Text>}
          </View>
  
        </ScrollView>
      </SafeAreaView>
    
    )
  }

  const styles = StyleSheet.create({
    sectionContainer: {
      marginTop: 32,
      paddingHorizontal: 24,
    },
    sectionTitle: {
      fontSize: 24,
    },
    sectionDescription: {
      marginTop: 8,
      fontSize: 18,
    },
    highlight: {
    },
    tinylogo: {
      width: 300,
      height: 300,
      alignSelf: 'center',
    },
    horisontalLayout: {
      flexDirection: 'row',
      marginTop: 30,
  
    },
  
    welcomeText: {
      fontSize: 40,
    },
  
    simpleText: {
      fontSize: 20,
    },
  
    tinyLogo: {
      width: 250,
      height: 250
    },
    container: {
      paddingTop: 50,
      flexDirection: 'row',
      justifyContent: 'center'
    },
    button: {
      flex: 1,
      justifyContent: "center",
      padding: 16,
      margin: 25,
    },
    section: {
      flexDirection: 'row',
      height: 50,
      marginTop: 20,
      marginLeft: 35,
      marginRight: 35,
      margin: 10,
    },
    inputStyle: {
      flex: 1,
      color: '#841584',
      paddingLeft: 15,
      paddingRight: 15,
      borderWidth: 1,
      borderRadius: 30,
      borderColor: '#dadae8',
    },
    buttonStyle: {
      backgroundColor: '#841584',
      borderWidth: 0,
      color: '#FFFFFF',
      borderColor: '#7DE24E',
      height: 40,
      alignItems: 'center',
      borderRadius: 30,
      marginLeft: 35,
      marginRight: 35,
      marginTop: 20,
      marginBottom: 20,
    },
    buttonTextStyle: {
      color: '#FFFFFF',
      paddingVertical: 10,
      fontSize: 16,
    },
    red: {
      color: 'red',
      fontWeight: 'bold',
      fontSize: 26,
      textAlign: 'center'
      },
      blue: {
      color: 'blue',
      fontWeight: 'bold',
      fontSize: 26,
      textAlign: 'center'
      },
      playButton: {
        width: 75,
        height: 75,
        backgroundColor: 'grey'
        }
        
  });

  export default GenreScreen;