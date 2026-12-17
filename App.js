import { useEffect, useMemo, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { GreatVibes_400Regular } from '@expo-google-fonts/great-vibes';
import { onAuthStateChanged } from 'firebase/auth';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';

import TabBar from './src/components/TabBar';
import { auth } from './src/firebase';
import { atMidnight, startOfWeek } from './src/plan';
import LibraryScreen from './src/screens/LibraryScreen';
import LoginScreen from './src/screens/LoginScreen';
import ProgressScreen from './src/screens/ProgressScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import TodayScreen from './src/screens/TodayScreen';
import TrainScreen from './src/screens/TrainScreen';
import WeekPlanScreen from './src/screens/WeekPlanScreen';
import YouScreen from './src/screens/YouScreen';

const TOP_INSET = Platform.OS === 'android' ? 36 : 16;
const BOTTOM_INSET = Platform.OS === 'android' ? 56 : 34;

export default function App() {
  const [fontsLoaded] = useFonts({ GreatVibes_400Regular });
  const today = useMemo(() => atMidnight(new Date()), []);
  const finishedDates = useMemo(() => {
    const monday = startOfWeek(today);
    return monday < today ? [monday] : [];
  }, [today]);

  const [tab, setTab] = useState('Today');
  const [overlay, setOverlay] = useState(null);
  const [sessionOpen, setSessionOpen] = useState(false);
  const [name, setName] = useState('John Doe');
  const [unit, setUnit] = useState('kg');
  const [rest, setRest] = useState(90);
  const [user, setUser] = useState(() => (auth ? undefined : null));
  const [authPage, setAuthPage] = useState('login');

  useEffect(() => {
    if (!auth) return undefined;
    let signedInUid = null;
    return onAuthStateChanged(auth, (next) => {
      setUser(next);
      if (!next) {
        signedInUid = null;
        setTab('Today');
        setOverlay(null);
        setSessionOpen(false);
        return;
      }
      if (next.uid !== signedInUid) {
        signedInUid = next.uid;
        if (next.displayName) setName(next.displayName);
        setTab('Today');
        setOverlay(null);
      }
    });
  }, []);

  if (!fontsLoaded || user === undefined) return null;

  if (!user) {
    return (
      <View style={styles.screen}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[
            styles.content,
            { paddingTop: TOP_INSET, paddingBottom: BOTTOM_INSET + 24 },
          ]}
          keyboardShouldPersistTaps="handled"
        >
          {authPage === 'register' ? (
            <RegisterScreen
              onSignIn={() => setAuthPage('login')}
              onRegistered={(displayName) => setName(displayName)}
            />
          ) : (
            <LoginScreen onCreateAccount={() => setAuthPage('register')} />
          )}
        </ScrollView>
        <StatusBar style="light" />
      </View>
    );
  }

  const training = overlay === 'train';
  let body;
  if (training) {
    body = <TrainScreen today={today} unit={unit} rest={rest} onLeave={() => setOverlay(null)} />;
  } else if (overlay === 'week') {
    body = (
      <WeekPlanScreen
        today={today}
        finishedDates={finishedDates}
        onBack={() => setOverlay(null)}
      />
    );
  } else if (tab === 'Library') {
    body = <LibraryScreen />;
  } else if (tab === 'Progress') {
    body = <ProgressScreen today={today} finishedDates={finishedDates} />;
  } else if (tab === 'You') {
    body = (
      <YouScreen
        name={name}
        setName={setName}
        email={user.email}
        unit={unit}
        setUnit={setUnit}
        rest={rest}
        setRest={setRest}
      />
    );
  } else {
    body = (
      <TodayScreen
        name={name}
        today={today}
        finishedDates={finishedDates}
        sessionOpen={sessionOpen}
        onStart={() => {
          setSessionOpen(true);
          setOverlay('train');
        }}
        onOpenWeek={() => setOverlay('week')}
      />
    );
  }

  return (
    <View style={styles.screen}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: TOP_INSET,
            paddingBottom: training ? BOTTOM_INSET + 24 : 16,
          },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        {body}
      </ScrollView>
      {training ? null : (
        <TabBar
          tab={overlay === 'week' ? 'Today' : tab}
          onChange={(next) => {
            setTab(next);
            setOverlay(null);
          }}
        />
      )}
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#000000',
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
  },
});
