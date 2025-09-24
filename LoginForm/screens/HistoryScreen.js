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

const HistoryScreen = ({ navigation, route }) => {

    const writer = route.params?.writer;
    const title = route.params?.title;
    const genre = route.params?.genre;
    const input = route.params?.input;
  
    
  
    return (
  
      <SafeAreaView>
        <ScrollView>
        <Text style={styles.plainText}>Last  3 Books read:</Text>
  
        <View  style={{backgroundColor:'#FDC892',flex:2,padding:10}}>
        
        <Text style={styles.plainText}>Title: {title}</Text>
          <Text style={styles.plainText}>Author: {writer}</Text>
          <Text style={styles.plainText}>Genre: {genre}</Text>
          <Text style={styles.plainText}>Number: {input}</Text>
          </View>
  
            
  
  
        </ScrollView>
      </SafeAreaView>
    );
  };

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

  export default HistoryScreen;