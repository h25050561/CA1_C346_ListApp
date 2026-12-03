import React, { useState } from 'react';
import {StatusBar, Button, SectionList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import { datasource } from './Data.js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {format} from 'date-fns';

const styles = StyleSheet.create({
	textStyle: {
    	fontSize: 15,
    	margin: 10,
   		textAlign: 'left',
 	 },
   opacityStyle: {
        marginHorizontal: 10,
      borderWidth: 1,
   },
   headerText: {
    fontSize: 20,
    margin: 10,
    textAlign: 'center',
    fontWeight:'bold',
    fontFamily:'impact'
  },
    descriptionText: {
        fontSize: 15,
        textAlign: 'left',
        color: 'gray',
        margin: 10,

    }
});

const Home = ({navigation}) => {
    const [mydata, setMydata] = useState([]);

    const getData = async() => {
        let datastr = await AsyncStorage.getItem('taskdata');
        if (datastr != null) {
            let jsondata = JSON.parse(datastr);
            setMydata(jsondata);
        }
        else {
            setMydata(datasource);
        }
    }

    getData()


  const renderItem = ({item, index, section}) => {
    return (
    <TouchableOpacity style={styles.opacityStyle}
    onPress={()=>
      {
          let datastr = JSON.stringify(mydata);
        navigation.navigate("Edit",{index:index, type:section.title, name:item.name, desc:item.desc, dDate:item.dDate, datastring: datastr})
      }
    }
    >
    <Text style={styles.textStyle}>{item.name}</Text>
        <Text style={styles.descriptionText}>Description: {item.desc}</Text>
        <Text style={styles.descriptionText}>Due Date: {format(item.dDate, "dd/MM/yyyy")}</Text>
    </TouchableOpacity>
    );
  };

   return (
    <View style={{marginTop:40}}>
      <StatusBar/>
	  <View style={{paddingHorizontal:20, paddingBottom:20}}>
          <Button title='Add Task' onPress={()=>{
              let datastr = JSON.stringify(mydata);
              navigation.navigate("Add", {datastring: datastr})
          }}/>
      </View>
      <SectionList sections={mydata} renderItem={renderItem}
      renderSectionHeader={({section:{title,bgcolor}})=>(
      <Text style={[styles.headerText,{backgroundColor:bgcolor}]}>
        {title}
      </Text>
      )}/>
    </View>
  );
};

export default Home;