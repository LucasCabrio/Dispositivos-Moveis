import AsyncStorage from '@react-native-async-storage/async-storage';

import { createDemoState } from '../data';

const STORAGE_KEY = '@vox-broadcast/state-v1';

export async function loadStoredState() {
  const stored = await AsyncStorage.getItem(STORAGE_KEY);
  if (!stored) {
    const demo = createDemoState();
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(demo));
    return demo;
  }
  return JSON.parse(stored);
}

export async function saveStoredState(state) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export async function resetStoredState() {
  const demo = createDemoState();
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(demo));
  return demo;
}
