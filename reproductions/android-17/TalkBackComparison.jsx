import React, {useState} from 'react';
import {Pressable, Switch, Text, View} from 'react-native';

export default function TalkBackComparison() {
  const [nativeChecked, setNativeChecked] = useState(false);
  const [customChecked, setCustomChecked] = useState(false);
  React.useEffect(() => { console.log('OSS_SWITCH', 'native', nativeChecked); }, [nativeChecked]);
  React.useEffect(() => { console.log('OSS_SWITCH', 'custom', customChecked); }, [customChecked]);
  const toggle = () => setCustomChecked(checked => !checked);

  return (
    <View style={{padding: 24, gap: 24}}>
      <Switch
        accessibilityLabel="Native switch"
        value={nativeChecked}
        onValueChange={setNativeChecked}
      />
      <View
        accessible
        accessibilityLabel="Custom switch"
        accessibilityRole="switch"
        accessibilityState={{checked: customChecked}}
        accessibilityActions={[{name: 'activate'}]}
        onAccessibilityAction={({nativeEvent}) => {
          if (nativeEvent.actionName === 'activate') {
            toggle();
          }
        }}>
        <Pressable
          accessible={false}
          importantForAccessibility="no-hide-descendants"
          onPress={toggle}
          style={{padding: 16}}>
          <Text>Custom switch: {customChecked ? 'On' : 'Off'}</Text>
        </Pressable>
      </View>
    </View>
  );
}
