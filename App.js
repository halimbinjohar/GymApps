import { useEffect, useMemo, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { GreatVibes_400Regular } from '@expo-google-fonts/great-vibes';
import { onAuthStateChanged } from 'firebase/auth';
import {
  ActivityIndicator,
  Modal,
  Platform,
  ScrollView,
  StatusBar as NativeStatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import TabBar from './src/components/TabBar';
import { deleteAccount } from './src/auth';
import { auth } from './src/firebase';
import { demoFinishedDates, isFirstSession } from './src/homeMode';
import { atMidnight, PLAN } from './src/plan';
import { loadWeekPlan, saveWeekPlan } from './src/weekPlan';
import { EMPTY_PROFILE, loadProfile, saveProfile } from './src/profile';
import LibraryScreen from './src/screens/LibraryScreen';
import LoginScreen from './src/screens/LoginScreen';
import ProgressScreen from './src/screens/ProgressScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import TodayScreen from './src/screens/TodayScreen';
import TrainScreen from './src/screens/TrainScreen';
import WeekPlanScreen from './src/screens/WeekPlanScreen';
import ProfileScreen from './src/screens/ProfileScreen';

const STATUS_BAR_HEIGHT =
  Platform.OS === 'android'
    ? NativeStatusBar.currentHeight ?? 24
    : Platform.OS === 'ios'
      ? 47
      : 0;
const TOP_INSET = STATUS_BAR_HEIGHT + (Platform.OS === 'web' ? 16 : 12);
const BOTTOM_INSET = Platform.OS === 'android' ? 56 : 34;

export default function App() {
  const [fontsLoaded] = useFonts({ GreatVibes_400Regular });
  const today = useMemo(() => atMidnight(new Date()), []);

  const [tab, setTab] = useState('Today');
  const [overlay, setOverlay] = useState(null);
  const [sessionOpen, setSessionOpen] = useState(false);
  const [name, setName] = useState('John Doe');
  const [unit, setUnit] = useState('kg');
  const [rest, setRest] = useState(90);
  const [user, setUser] = useState(() => (auth ? undefined : null));
  const [authPage, setAuthPage] = useState('login');
  const [firstSession, setFirstSession] = useState(false);
  const [finishedDates, setFinishedDates] = useState([]);
  const [homeReady, setHomeReady] = useState(false);
  const [profile, setProfile] = useState(EMPTY_PROFILE);
  const [profileUid, setProfileUid] = useState(null);
  const [deletingAccount, setDeletingAccount] = useState(false);
  const [plan, setPlan] = useState(PLAN);
  const [planUid, setPlanUid] = useState(null);

  useEffect(() => {
    if (!auth) return undefined;
    let signedInUid = null;
    let cancelled = false;

    const unsubscribe = onAuthStateChanged(auth, (next) => {
      setUser(next);
      if (!next) {
        signedInUid = null;
        setTab('Today');
        setOverlay(null);
        setSessionOpen(false);
        setFirstSession(false);
        setFinishedDates([]);
        setProfile({ ...EMPTY_PROFILE });
        setProfileUid(null);
        setPlan({ ...PLAN });
        setPlanUid(null);
        setName('John Doe');
        setUnit('kg');
        setRest(90);
        setHomeReady(true);
        return;
      }

      if (next.uid === signedInUid) return;
      signedInUid = next.uid;
      setHomeReady(false);
      if (next.displayName) setName(next.displayName);
      setTab('Today');
      setOverlay(null);

      (async () => {
        await Promise.resolve();
        let first = await isFirstSession(next.uid);
        if (!first) {
          await new Promise((resolve) => setTimeout(resolve, 0));
          first = await isFirstSession(next.uid);
        }
        const saved = await loadProfile(next.uid);
        const savedPlan = await loadWeekPlan(next.uid);
        if (cancelled || signedInUid !== next.uid) return;
        setPlan(savedPlan);
        setPlanUid(next.uid);
        setFirstSession(first);
        setFinishedDates(first ? [] : demoFinishedDates(today));
        setProfile(saved);
        if (saved.name != null) setName(saved.name);
        else if (next.displayName) setName(next.displayName);
        else setName('John Doe');
        setUnit(saved.unit === 'lb' ? 'lb' : 'kg');
        setRest(Number.isFinite(saved.rest) ? saved.rest : 90);
        setProfileUid(next.uid);
        setHomeReady(true);
      })();
    });

    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, [today]);

  useEffect(() => {
    if (!profileUid || user?.uid !== profileUid) return;
    saveProfile(profileUid, {
      ...profile,
      name,
      unit,
      rest,
    }).catch(() => {});
  }, [profileUid, user?.uid, profile, name, unit, rest]);

  async function handleDeleteAccount() {
    setDeletingAccount(true);
    const started = Date.now();
    try {
      await deleteAccount();
      const remaining = 800 - (Date.now() - started);
      if (remaining > 0) await new Promise((resolve) => setTimeout(resolve, remaining));
    } finally {
      setAuthPage('login');
      setDeletingAccount(false);
    }
  }

  function changePlan(nextPlan) {
    setPlan(nextPlan);
    if (user?.uid && planUid === user.uid) saveWeekPlan(user.uid, nextPlan).catch(() => {});
  }

  function handleRegistered(displayName) {
    setName(displayName);
    setFirstSession(true);
    setFinishedDates([]);
  }

  if (!fontsLoaded || user === undefined || (user && !homeReady)) return null;

  const training = Boolean(user) && overlay === 'train';
  let body;
  if (!user) {
    body = authPage === 'register' ? (
      <RegisterScreen
        onSignIn={() => setAuthPage('login')}
        onRegistered={handleRegistered}
      />
    ) : (
      <LoginScreen onCreateAccount={() => setAuthPage('register')} />
    );
  } else if (training) {
    body = (
      <TrainScreen
        today={today}
        unit={unit}
        rest={rest}
        firstSession={firstSession}
        plan={plan}
        onLeave={() => setOverlay(null)}
      />
    );
  } else if (overlay === 'week') {
    body = (
      <WeekPlanScreen
        today={today}
        finishedDates={finishedDates}
        plan={plan}
        onChangePlan={changePlan}
        onBack={() => setOverlay(null)}
      />
    );
  } else if (tab === 'Library') {
    body = <LibraryScreen gender={profile.gender} />;
  } else if (tab === 'Progress') {
    body = <ProgressScreen today={today} finishedDates={finishedDates} profile={profile} />;
  } else if (tab === 'Profile') {
    body = (
      <ProfileScreen
        name={name}
        setName={setName}
        email={user.email}
        unit={unit}
        setUnit={setUnit}
        rest={rest}
        setRest={setRest}
        profile={profile}
        setProfile={setProfile}
        accountPhoto={user.photoURL}
        onDeleteAccount={handleDeleteAccount}
      />
    );
  } else {
    body = (
      <TodayScreen
        name={name}
        today={today}
        finishedDates={finishedDates}
        sessionOpen={sessionOpen}
        firstSession={firstSession}
        photo={profile.photo || user.photoURL}
        plan={plan}
        onStart={() => {
          setSessionOpen(true);
          setOverlay('train');
        }}
        onOpenWeek={() => setOverlay('week')}
      />
    );
  }

  return (
    <View style={[styles.screen, { paddingTop: TOP_INSET }]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          {
            paddingBottom: !user || training ? BOTTOM_INSET + 24 : 16,
          },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        {body}
      </ScrollView>
      {!user || training ? null : (
        <TabBar
          tab={overlay === 'week' ? 'Today' : tab}
          onChange={(next) => {
            setTab(next);
            setOverlay(null);
          }}
        />
      )}
      <StatusBar style="light" />
      <Modal visible={deletingAccount} transparent animationType="fade" onRequestClose={() => {}}>
        <View style={styles.deletingOverlay}>
          <ActivityIndicator size="large" color="#FFEE00" />
          <Text style={styles.deletingText}>Deleting your account…</Text>
        </View>
      </Modal>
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
  deletingOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.88)',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  deletingText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
});
