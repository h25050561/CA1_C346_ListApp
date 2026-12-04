import React, {useState} from 'react';
import {Alert, View, Button, Text, TextInput} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RNDateTimePicker from "@react-native-community/datetimepicker";
import {format} from 'date-fns';

const Edit = ({navigation, route}) => {
    const [tName, setTName] = useState(route.params.name);
    const [tDescription, setTDescription] = useState(route.params.desc);
    const [date, setDate] = useState(new Date(route.params.dDate));
    const [show, setShow] = useState(false);

    const setData = async (value) => {
        await AsyncStorage.setItem("taskdata", value);
        navigation.navigate("Home");
    }

    return (
        <View style={{marginTop: 40, paddingHorizontal: 10}}>
            <Text>Task name:</Text>
            <TextInput value={tName} style={{borderWidth: 1}} onChangeText={(text) => setTName(text)}/>
            <Text>Description:</Text>
            <TextInput value={tDescription} style={{borderWidth: 1}} onChangeText={(text) => setTDescription(text)}/>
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
            <View style={{flexDirection: "row"}}>
                <View style={{margin: 10, flex: 1}}>
                    <Button title='Save'
                            onPress={() => {
                                let mydata = JSON.parse(route.params.datastring);
                                let indexnum = 1
                                if (route.params.type === "Low Priority") {
                                    indexnum = 0;
                                }
                                mydata[indexnum].data[route.params.index].name = tName;
                                mydata[indexnum].data[route.params.index].desc = tDescription;
                                mydata[indexnum].data[route.params.index].dDate = date;
                                let stringdata = JSON.stringify(mydata);
                                setData(stringdata);
                            }
                            }
                    />
                </View>
                <View style={{margin: 10, flex: 1}}>
                    <Button title='Delete'
                            onPress={() => {
                                let mydata = JSON.parse(route.params.datastring)
                                let indexnum = 1
                                if (route.params.type === "Low Priority") {
                                    indexnum = 0;
                                }
                                Alert.alert("Are you sure?", '',
                                    [{
                                        text: 'Yes', onPress: () => {
                                            mydata[indexnum].data.splice(route.params.index, 1);
                                            let stringdata = JSON.stringify(mydata);
                                            setData(stringdata);
                                        }
                                    },
                                        {text: 'No'}])
                            }
                            }
                    />
                </View>
            </View>
        </View>
    );
};

export default Edit;