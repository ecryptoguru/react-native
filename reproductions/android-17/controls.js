import React, {useState} from 'react';
import {AppRegistry, ScrollView, Text, View} from 'react-native';
import TalkBackComparison from './TalkBackComparison';
import PermissionItem from './reporter-components/PermissionItem';
import {name as appName} from '../app.json';

function BaselineRow({name, a = {}, b = {}, width}) {
  const log = label => ({nativeEvent: {layout: {y, height, width}}}) =>
    console.log('OSS_BASELINE', name, label, JSON.stringify({y, height, width}));
  return <View style={{flexDirection:'row', alignItems:'baseline', width}}>
    <Text style={[{fontSize:20}, a]} onLayout={log('A')}>A</Text>
    <Text style={[{fontSize:20}, b]} onLayout={log('B')}>{name === 'wrapped' ? 'B B B B B B' : 'B'}</Text>
  </View>;
}
function Controls() {
  const [checked, setChecked] = useState(false);
  React.useEffect(() => { console.log('OSS_SWITCH', 'reporter', checked); }, [checked]);
  return <ScrollView contentContainerStyle={{paddingTop:64, paddingHorizontal:18}}>
    <TalkBackComparison />
    <PermissionItem title="Reporter switch" value={checked} onChange={setChecked} />
    <BaselineRow name="zero" />
    <BaselineRow name="top" b={{paddingTop:30}} />
    <BaselineRow name="bottom" b={{paddingBottom:30}} />
    <BaselineRow name="wrapped" a={{fontSize:24}} b={{fontSize:16, flexShrink:1}} width={54}/>
  </ScrollView>;
}
AppRegistry.registerComponent(appName, () => Controls);
