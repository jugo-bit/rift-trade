import React from 'react';
import { Text, View, Button } from 'react-native';

export default function App() {
  return (
    <View style={{flex:1, backgroundColor:'#0B0B0C', alignItems:'center', justifyContent:'center'}}>
      <Text style={{color:'#D4AF37', fontSize:22, marginBottom:10}}>Riftbound Local (Mobile)</Text>
      <Text style={{color:'#fff', marginBottom:20}}>Mobile companion app skeleton (Expo)</Text>
      <Button title="Open Web App" onPress={()=>{}} />
    </View>
  );
}
