import { Tabs } from 'expo-router';
import { View, StyleSheet } from 'react-native';
import { COLORS } from '../../constants/colors';

function TabIcon({ color, focused, type }: { color: string; focused: boolean; type: 'home' | 'history' | 'ranking' | 'profile' }) {
  const opacity = focused ? 1 : 0.5;
  return (
    <View style={[styles.iconWrapper, { opacity }]}>
      {type === 'home' && <HomeIcon color={color} />}
      {type === 'history' && <HistoryIcon color={color} />}
      {type === 'ranking' && <RankingIcon color={color} />}
      {type === 'profile' && <ProfileIcon color={color} />}
    </View>
  );
}

function HomeIcon({ color }: { color: string }) {
  return (
    <View style={styles.icon}>
      <View style={[styles.homeRoof, { borderBottomColor: color }]} />
      <View style={[styles.homeBody, { borderColor: color }]} />
    </View>
  );
}

function HistoryIcon({ color }: { color: string }) {
  return (
    <View style={styles.icon}>
      <View style={[styles.historyCircle, { borderColor: color }]} />
      <View style={[styles.historyArrow, { borderColor: color }]} />
    </View>
  );
}

function RankingIcon({ color }: { color: string }) {
  return (
    <View style={[styles.icon, { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center', gap: 2 }]}>
      <View style={[styles.rankBar, { height: 12, backgroundColor: color }]} />
      <View style={[styles.rankBar, { height: 18, backgroundColor: color }]} />
      <View style={[styles.rankBar, { height: 10, backgroundColor: color }]} />
    </View>
  );
}

function ProfileIcon({ color }: { color: string }) {
  return (
    <View style={styles.icon}>
      <View style={[styles.profileHead, { borderColor: color, backgroundColor: 'transparent' }]} />
      <View style={[styles.profileBody, { borderColor: color }]} />
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: '#F59E0B',
        tabBarInactiveTintColor: 'rgba(255,255,255,0.4)',
        tabBarLabelStyle: styles.tabLabel,
        tabBarBackground: () => <View style={styles.tabBarBg} />,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'ホーム',
          tabBarIcon: ({ color, focused }) => <TabIcon color={color} focused={focused} type="home" />,
          tabBarAccessibilityLabel: 'ホームタブ',
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: '診断履歴',
          tabBarIcon: ({ color, focused }) => <TabIcon color={color} focused={focused} type="history" />,
          tabBarAccessibilityLabel: '診断履歴タブ',
        }}
      />
      <Tabs.Screen
        name="ranking"
        options={{
          title: 'ランキング',
          tabBarIcon: ({ color, focused }) => <TabIcon color={color} focused={focused} type="ranking" />,
          tabBarAccessibilityLabel: 'ランキングタブ',
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: '設定',
          tabBarIcon: ({ color, focused }) => <TabIcon color={color} focused={focused} type="profile" />,
          tabBarAccessibilityLabel: '設定タブ',
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: 'rgba(15,31,53,0.95)',
    borderTopColor: 'rgba(255,255,255,0.1)',
    borderTopWidth: 1,
    height: 80,
    paddingBottom: 16,
  },
  tabBarBg: {
    flex: 1,
    backgroundColor: 'rgba(15,31,53,0.95)',
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '600',
  },
  iconWrapper: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    width: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  homeRoof: {
    width: 0,
    height: 0,
    borderLeftWidth: 9,
    borderRightWidth: 9,
    borderBottomWidth: 8,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    marginBottom: 1,
  },
  homeBody: {
    width: 14,
    height: 9,
    borderWidth: 1.5,
    borderTopWidth: 0,
  },
  historyCircle: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
  },
  historyArrow: {
    position: 'absolute',
    width: 5,
    height: 5,
    borderTopWidth: 2,
    borderRightWidth: 2,
    transform: [{ rotate: '45deg' }],
    top: 1,
    right: 0,
  },
  rankBar: {
    width: 5,
    borderRadius: 2,
  },
  profileHead: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    marginBottom: 2,
  },
  profileBody: {
    width: 18,
    height: 8,
    borderTopLeftRadius: 9,
    borderTopRightRadius: 9,
    borderWidth: 2,
    borderBottomWidth: 0,
  },
});
