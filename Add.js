import React, {useState} from 'react';
import {StatusBar, View, Button, Text, TextInput} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RNDateTimePicker from "@react-native-community/datetimepicker";
import {format} from 'date-fns';


const Add = ({navigation, route}) => {
    const [tName, setTName] = useState("");
    const [tDescription, setTDescription] = useState("");
    const [date, setDate] = useState(new Date());
    const [show, setShow] = useState(false);
    const [type, setType] = useState("Low Priority");

    const setData = async (value) => {
        await AsyncStorage.setItem("taskdata", value);
        navigation.navigate("Home");
    }

    return (
        <View style={{marginTop: 40, paddingHorizontal: 10 }}>
            <StatusBar/>
            <Text>Task Name:</Text>
            <TextInput style={{borderWidth: 1}} onChangeText={(text) => setTName(text)}/>
            <Text>Description:</Text>
            <TextInput style={{borderWidth: 1}} onChangeText={(text) => setTDescription(text)}/>
            <Text>Due Date:</Text>
            <View style={{flexDirection: "row", paddingHorizontal: 15}}>
                <Button title={format(date, "dd/MM/yyyy")} onPress={() => setShow(true)} />
            </View>
            {show === true && (
                <RNDateTimePicker value={date} mode='date' onValueChange={(event, date) => {
                    setDate(date);
                    setShow(false);
                }}
                onDismiss={() => setShow(false)}/>
            )}
            <Text>Type:</Text>
            <Picker onValueChange={(value) => setType(value)}>
                <Picker.Item label='Low Priority' value='Low Priority'/>
                <Picker.Item label='High Priority' value='High Priority'/>
            </Picker>
            <Button title='Submit'
                    onPress={() => {
                        let mydata = JSON.parse(route.params.datastring)
                        let item = {name: tName, desc: tDescription, dDate:date};
                        let indexnum = 1;
                        if (type === "Low Priority") {
                            indexnum = 0;
                        }
                        mydata[indexnum].data.push(item);
                        let stringdata = JSON.stringify(mydata);
                        setData(stringdata);
                    }
                    }
            />
        </View>
    );
};

export default Add;