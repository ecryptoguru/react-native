import React, {useEffect, useState} from 'react';
import {AccessibilityInfo, AppRegistry, Text, View} from 'react-native';
function Services() {
  const [result, setResult] = useState('Loading');
  useEffect(() => {
    async function read() {
      try {
        const all = await AccessibilityInfo.getEnabledAccessibilityServices();
        const spoken = await AccessibilityInfo.getEnabledAccessibilityServices(1);
        const result = JSON.stringify({all, spoken});
        console.log('OSS_SERVICES', result);
        setResult(result);
      } catch (error) {setResult(String(error)); console.warn('OSS_SERVICES_ERROR', String(error));}
    }
    read();
    const sub = AccessibilityInfo.addEventListener('screenReaderChanged', read);
    return () => sub.remove();
  }, []);
  return <View style={{padding:48}}><Text selectable>{result}</Text></View>;
}
AppRegistry.registerComponent('RNTesterApp', () => Services);
