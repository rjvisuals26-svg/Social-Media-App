import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  ScrollView,
  TextInput,
  Dimensions,
  Animated,
  Platform,
  Alert,
  StatusBar,
  RefreshControl,
} from 'react-native';
import { Ionicons, Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import BASE_URL from '../src/api/apiConfig';


const { width } = Dimensions.get('window');

const THEME = {
  bg: '#F8F9FD',
  surface: '#FFFFFF',
  primary: '#9D50BB', // Vibrant Purple
  secondary: '#6E48AA', // Deep Indigo
  accent: '#EBEFF7',
  text: '#1A1A2E',
  textMuted: '#7E7E8F',
  border: 'rgba(157, 80, 187, 0.1)',
  glass: 'rgba(255, 255, 255, 0.8)',
};

const StatItem = ({ label, count, delay = 0 }) => {
  const scale = useRef(new Animated.Value(0.9)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, { toValue: 1, delay, useNativeDriver: true, tension: 50, friction: 7 }),
      Animated.timing(opacity, { toValue: 1, duration: 400, delay, useNativeDriver: true })
    ]).start();
  }, []);

  return (
    <Animated.View style={[styles.statBox, { opacity, transform: [{ scale }] }]}>
      <Text style={styles.statCount}>{count}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </Animated.View>
  );
};

const IconicAvatar = ({ size = 100 }) => {
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.05, duration: 2000, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 2000, useNativeDriver: true })
      ])
    ).start();
  }, []);

  return (
    <Animated.View style={[styles.avatarWrapper, { width: size, height: size, borderRadius: size / 2, transform: [{ scale: pulse }] }]}>
      <LinearGradient
        colors={[THEME.primary, THEME.secondary]}
        style={[styles.avatarGrad, { borderRadius: size / 2 }]}
      >
        <Text style={[styles.avatarText, { fontSize: size * 0.5 }]}>R</Text>
      </LinearGradient>
      <View style={styles.onlineDot} />
    </Animated.View>
  );
};

export default function Profile({ goBack }) {
  const insets = useSafeAreaInsets();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState('');
  const [editBio, setEditBio] = useState('');
  
  // Animation Values
  const contentFade = useRef(new Animated.Value(0)).current;
  const headerMove = useRef(new Animated.Value(-50)).current;
  
  // const BASE_URL = 'http://192.168.1.113:3000';


  useEffect(() => {
    fetchProfileData();
    startEntranceAnimation();
  }, []);

  const startEntranceAnimation = () => {
    Animated.parallel([
      Animated.timing(contentFade, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.spring(headerMove, { toValue: 0, tension: 40, friction: 8, useNativeDriver: true })
    ]).start();
  };

  const fetchProfileData = async () => {
    try {
      const [profRes, postsRes] = await Promise.all([
        fetch(`${BASE_URL}/profile`),
        fetch(`${BASE_URL}/profile/posts`)
      ]);
      const profData = await profRes.json();
      const postsData = await postsRes.json();
      
      setProfile(profData);
      setPosts(postsData);
      setEditName(profData.name);
      setEditBio(profData.bio);
    } catch (e) {
      console.error(e);
      Alert.alert("Aura Offline", "Could not sync with the social database.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    fetchProfileData();
  };

  const handleUpdate = async () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/profile`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: editName, bio: editBio })
      });
      if (res.ok) {
        setProfile({ ...profile, name: editName, bio: editBio });
        setIsEditing(false);
      }
    } catch (e) {
      Alert.alert("Error", "Could not sync profile to database");
    } finally {
      setLoading(false);
    }
  };

  if (loading && !profile) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color={THEME.primary} />
        <Text style={styles.loadingText}>Awakening Aura...</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" />
      
      {/* Background Ambience */}
      <View style={styles.bgGlow} />
      <View style={styles.bgGlowSecondary} />

      <ScrollView 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={THEME.primary} />
        }
      >
        
        {/* Header Section */}
        <Animated.View style={[styles.header, { transform: [{ translateY: headerMove }] }]}>
          <TouchableOpacity onPress={goBack} style={styles.backCircle}>
            <Ionicons name="chevron-back" size={24} color={THEME.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>RJ VISUALS</Text>
          <TouchableOpacity style={styles.backCircle} onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            setIsEditing(!isEditing);
          }}>
            <Feather name={isEditing ? "x" : "edit-3"} size={20} color={isEditing ? THEME.primary : THEME.text} />
          </TouchableOpacity>
        </Animated.View>

        {/* Profile Hero Section */}
        <Animated.View style={[styles.profileHero, { opacity: contentFade }]}>
          <IconicAvatar size={120} />
          
          {isEditing ? (
            <View style={styles.editForm}>
              <View style={styles.inputContainer}>
                <Feather name="user" size={20} color={THEME.primary} style={styles.inputIcon} />
                <TextInput
                  style={styles.nameInput}
                  value={editName}
                  onChangeText={setEditName}
                  placeholder="Display Name"
                  placeholderTextColor={THEME.textMuted}
                />
              </View>
              <View style={styles.inputContainer}>
                <Feather name="edit-2" size={20} color={THEME.primary} style={[styles.inputIcon, { top: 22 }]} />
                <TextInput
                  style={[styles.bioInput, { textAlignVertical: 'top' }]}
                  value={editBio}
                  onChangeText={setEditBio}
                  multiline
                  placeholder="Aura Bio"
                  placeholderTextColor={THEME.textMuted}
                />
              </View>
              <TouchableOpacity style={styles.saveBtn} onPress={handleUpdate}>
                <LinearGradient colors={[THEME.primary, THEME.secondary, THEME.primary]} start={{x:0, y:0}} end={{x:1, y:0}} style={styles.saveBtnGrad}>
                  <Text style={styles.saveBtnText}>Update Profile</Text>
                  <Feather name="zap" size={18} color="#FFF" style={{ marginLeft: 8 }} />
                </LinearGradient>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.infoWrapper}>
              <Text style={styles.userName}>{profile?.name}</Text>
              <Text style={styles.userBio}>{profile?.bio}</Text>
            </View>
          )}

          {/* Glassmorphic Stats Bar */}
          {!isEditing && (
            <View style={styles.statsContainer}>
              <StatItem label="Followers" count={profile?.followers.toLocaleString()} delay={100} />
              <View style={styles.vDivider} />
              <StatItem label="Following" count={profile?.following.toLocaleString()} delay={200} />
              <View style={styles.vDivider} />
              <StatItem label="Visuals" count={posts.length} delay={300} />
            </View>
          )}
        </Animated.View>

        {!isEditing && (
          <View style={styles.contentArea}>
            <View style={styles.tabHeader}>
              <TouchableOpacity style={styles.activeTab}>
                <Text style={styles.tabText}>PORTFOLIO</Text>
                <View style={styles.tabIndicator} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.inactiveTab}>
                <Text style={styles.inactiveTabText}>SERIES</Text>
              </TouchableOpacity>
            </View>

            {/* Post Grid */}
            <View style={styles.postGrid}>
              {posts.map((post, idx) => (
                <Animated.View 
                  key={post.id} 
                  style={[
                    styles.gridItem,
                    { 
                      opacity: contentFade,
                      transform: [{ translateY: contentFade.interpolate({ inputRange: [0, 1], outputRange: [50, 0] }) }] 
                    }
                  ]}
                >
                  <TouchableOpacity activeOpacity={0.9} style={styles.gridBtn}>
                    <Image
                      source={{ uri: `https://loremflickr.com/400/400/photography?lock=${post.id + 20}` }}
                      style={styles.postImg}
                      key={`post-img-${post.id}`}
                    />
                    <LinearGradient
                      colors={['transparent', 'rgba(0,0,0,0.8)']}
                      style={styles.postOverlay}
                    >
                      <View style={styles.postStats}>
                        <View style={styles.glassStat}>
                          <Ionicons name="heart" size={10} color={THEME.primary} />
                          <Text style={styles.postStatText}>{post.likes}</Text>
                        </View>
                      </View>
                    </LinearGradient>
                  </TouchableOpacity>
                </Animated.View>
              ))}
            </View>

            {posts.length === 0 && (
              <View style={styles.emptyContainer}>
                <MaterialCommunityIcons name="molecule" size={60} color={THEME.accent} />
                <Text style={styles.emptyText}>The void is currently empty.</Text>
                <Text style={styles.emptySub}>Refresh or create new threads to build your aura.</Text>
              </View>
            )}
          </View>
        )}

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Floating Signature */}
      <View style={[styles.signature, { bottom: insets.bottom + 15 }]}>
         <View style={styles.sigLine} />
         <Text style={styles.sigText}>RJ VISUALS • PRODUCTION CORE</Text>
         <View style={styles.sigLine} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: THEME.bg },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { color: THEME.primary, marginTop: 15, fontWeight: '900', letterSpacing: 2, fontSize: 12 },
  
  bgGlow: {
    position: 'absolute', top: -width * 0.4, right: -width * 0.2,
    width: width * 1.2, height: width * 1.2,
    borderRadius: width * 0.6,
    backgroundColor: THEME.primary,
    opacity: 0.1,
  },
  bgGlowSecondary: {
    position: 'absolute', bottom: -width * 0.6, left: -width * 0.3,
    width: width * 1.4, height: width * 1.4,
    borderRadius: width * 0.7,
    backgroundColor: THEME.secondary,
    opacity: 0.08,
  },
  
  header: { 
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', 
    paddingHorizontal: 20, paddingVertical: 15 
  },
  backCircle: { 
    width: 46, height: 46, borderRadius: 23, 
    backgroundColor: THEME.accent, justifyContent: 'center', alignItems: 'center',
    borderWidth: 1, borderColor: THEME.border
  },
  headerTitle: { fontSize: 14, fontWeight: '900', color: THEME.text, letterSpacing: 4, opacity: 0.8 },
  
  profileHero: { alignItems: 'center', marginTop: 10, paddingHorizontal: 25 },
  avatarWrapper: {
    padding: 6, backgroundColor: '#FFF', 
    justifyContent: 'center', alignItems: 'center',
    marginBottom: 20, elevation: 15, shadowColor: THEME.primary, shadowOpacity: 0.2, shadowRadius: 15
  },
  avatarGrad: { flex: 1, width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: '#FFF', fontWeight: '900' },
  onlineDot: { 
    position: 'absolute', bottom: 8, right: 12, width: 16, height: 16, 
    borderRadius: 8, backgroundColor: '#34C759', borderWidth: 4, borderColor: THEME.bg 
  },
  
  infoWrapper: { alignItems: 'center' },
  userName: { fontSize: 32, fontWeight: '900', color: THEME.text, marginBottom: 12, letterSpacing: -0.5 },
  userBio: { fontSize: 15, color: THEME.textMuted, textAlign: 'center', lineHeight: 24, marginBottom: 35, paddingHorizontal: 10 },
  
  statsContainer: { 
    flexDirection: 'row', backgroundColor: THEME.glass, borderRadius: 30, 
    paddingVertical: 18, paddingHorizontal: 0, width: '100%',
    justifyContent: 'space-around', alignItems: 'center',
    borderWidth: 1, borderColor: THEME.border,
    overflow: 'hidden'
  },
  statBox: { alignItems: 'center', flex: 1 },
  statCount: { fontSize: 20, fontWeight: '900', color: THEME.text },
  statLabel: { fontSize: 10, color: THEME.textMuted, fontWeight: '800', textTransform: 'uppercase', marginTop: 6, letterSpacing: 1 },
  vDivider: { width: 1, height: 30, backgroundColor: THEME.border },

  contentArea: { marginTop: 45, borderTopLeftRadius: 40, borderTopRightRadius: 40, backgroundColor: THEME.surface, flex: 1, paddingBottom: 20 },
  tabHeader: { flexDirection: 'row', padding: 30, gap: 40, justifyContent: 'center' },
  activeTab: { position: 'relative', alignItems: 'center' },
  tabText: { fontSize: 14, fontWeight: '900', color: THEME.text, letterSpacing: 2 },
  tabIndicator: { position: 'absolute', bottom: -10, width: 30, height: 4, backgroundColor: THEME.primary, borderRadius: 2, shadowColor: THEME.primary, shadowRadius: 10, shadowOpacity: 1 },
  inactiveTab: { opacity: 0.4 },
  inactiveTabText: { fontSize: 14, fontWeight: '800', color: THEME.text, letterSpacing: 2 },

  postGrid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 0, width: '100%' },
  gridItem: { width: width / 3, height: width / 3, padding: 1, backgroundColor: 'transparent' },
  gridBtn: { flex: 1, borderRadius: 4, overflow: 'hidden' },
  postImg: { width: '100%', height: '100%', backgroundColor: THEME.accent },
  postOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, height: '50%', padding: 5, justifyContent: 'flex-end' },
  postStats: { flexDirection: 'row', justifyContent: 'center' },
  glassStat: { 
    backgroundColor: 'rgba(0,0,0,0.6)', paddingVertical: 2, paddingHorizontal: 6, 
    borderRadius: 8, flexDirection: 'row', alignItems: 'center', gap: 4,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)'
  },
  postStatText: { color: '#FFF', fontSize: 9, fontWeight: '900' },

  editForm: { width: '100%', gap: 15, marginBottom: 25 },
  inputContainer: { width: '100%', position: 'relative', marginBottom: 5 },
  inputIcon: { position: 'absolute', left: 20, top: 18, zIndex: 1 },
  nameInput: { backgroundColor: THEME.accent, padding: 18, paddingLeft: 55, borderRadius: 24, color: THEME.text, fontSize: 16, fontWeight: '700', borderWidth: 1, borderColor: THEME.border },
  bioInput: { backgroundColor: THEME.accent, padding: 18, paddingLeft: 55, borderRadius: 24, color: THEME.text, fontSize: 15, minHeight: 120, borderWidth: 1, borderColor: THEME.border },
  saveBtn: { marginTop: 10, borderRadius: 24, overflow: 'hidden', elevation: 8, shadowColor: THEME.primary, shadowOpacity: 0.3, shadowRadius: 10 },
  saveBtnGrad: { padding: 18, alignItems: 'center', flexDirection: 'row', justifyContent: 'center' },
  saveBtnText: { color: '#FFF', fontWeight: '900', fontSize: 16, letterSpacing: 2, textTransform: 'uppercase' },
  
  emptyContainer: { alignItems: 'center', marginTop: 70, paddingHorizontal: 40 },
  emptyText: { color: THEME.text, marginTop: 20, fontSize: 16, fontWeight: '900', letterSpacing: 1 },
  emptySub: { color: THEME.textMuted, textAlign: 'center', marginTop: 10, fontSize: 13, lineHeight: 20 },
  
  signature: { position: 'absolute', width: '100%', alignItems: 'center', flexDirection: 'row', justifyContent: 'center', gap: 15 },
  sigLine: { height: 1, width: 40, backgroundColor: THEME.textMuted, opacity: 0.2 },
  sigText: { fontSize: 9, color: THEME.textMuted, fontWeight: '900', letterSpacing: 4, opacity: 0.5 },
});
