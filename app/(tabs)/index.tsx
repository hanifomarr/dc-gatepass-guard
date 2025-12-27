import { Text, View } from '@/components/Themed';
import { router, useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet } from 'react-native';
import { ActivityIndicator, Avatar, Button, Card, Paragraph, Surface, Title } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../src/contexts/AuthContext';
import { api } from '../../src/services/api/MockApi';
import { Visitor } from '../../src/types';

export default function TabOneScreen() {
  const { user, signOut } = useAuth();
  const [visitors, setVisitors] = useState<Visitor[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    try {
      const data = await api.getVisitors();
      setVisitors(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
        loadData();
    }, [])
  );

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    loadData();
  }, []);

  const checkedInCount = visitors.filter(v => v.status === 'CHECKED_IN').length;
  const expectedCount = visitors.filter(v => v.status === 'EXPECTED').length;

  return (
    <SafeAreaView style={styles.container}>
       <View style={styles.header}>
          <View>
            <Text variant="headlineSmall" style={styles.greeting}>Hello, {user?.name}</Text>
            <Text variant="bodyMedium" style={styles.date}>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</Text>
          </View>
          <Button icon="logout" mode="text" onPress={signOut} textColor="#64748B">
            Logout
          </Button>
       </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <Title style={styles.sectionTitle}>Overview</Title>
        <View style={styles.statsContainer}>
            <Surface style={[styles.statCard, { backgroundColor: '#FFF3ED' }]} elevation={0}>
                <Card.Content>
                    <Title style={[styles.statNumber, { color: '#FF6B2C' }]}>{checkedInCount}</Title>
                    <Paragraph style={{ color: '#E85D1F', fontWeight: '600' }}>Inside Premises</Paragraph>
                </Card.Content>
            </Surface>
            <Surface style={[styles.statCard, { backgroundColor: '#EFF6FF' }]} elevation={0}>
                <Card.Content>
                    <Title style={[styles.statNumber, { color: '#3B82F6' }]}>{expectedCount}</Title>
                    <Paragraph style={{ color: '#1E40AF', fontWeight: '600' }}>Expected</Paragraph>
                </Card.Content>
            </Surface>
        </View>

        <View style={styles.recentHeader}>
            <Title style={styles.sectionTitle}>Recent Activity</Title>
            <Button mode="text" onPress={() => router.push('/(tabs)/visitors')}>View All</Button>
        </View>
        
        {loading ? (
             <ActivityIndicator animating={true} style={{ marginTop: 20 }} />
        ) : (
            visitors.slice(0, 5).map(visitor => (
                <Surface key={visitor.id} style={styles.visitorCard} elevation={1}>
                    <Card.Title
                        title={visitor.name}
                        titleStyle={{ fontWeight: '600', color: '#1E293B' }}
                        subtitle={`${visitor.vehiclePlate} • ${visitor.targetUnit}`}
                        subtitleStyle={{ color: '#64748B' }}
                        left={(props) => (
                            <Avatar.Text 
                                {...props} 
                                size={48} 
                                label={visitor.name.substring(0,2).toUpperCase()} 
                                style={{ backgroundColor: visitor.status === 'CHECKED_IN' ? '#FFF3ED' : '#F1F5F9' }}
                                color={visitor.status === 'CHECKED_IN' ? '#E85D1F' : '#475569'}
                            />
                        )}
                        right={(props) => (
                            <View style={{ marginRight: 16 }}>
                                <Text 
                                    style={[
                                        styles.statusText, 
                                        { color: visitor.status === 'CHECKED_IN' ? '#FF6B2C' : '#64748B' }
                                    ]}
                                >
                                    {visitor.status.replace('_', ' ')}
                                </Text>
                            </View>
                        )}
                    />
                </Surface>
            ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
  },
  greeting: {
    fontWeight: '700',
    color: '#1E293B',
  },
  date: {
    color: '#64748B',
    marginTop: 4,
  },
  scrollContent: {
    padding: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
    marginTop: 8,
  },
  statCard: {
    width: '48%',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#FFE5D9',
  },
  statNumber: {
    fontSize: 36,
    fontWeight: '800',
    marginBottom: 4,
  },
  sectionTitle: {
    marginBottom: 12,
    fontSize: 18,
    fontWeight: '700',
    color: '#334155',
  },
  recentHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8,
  },
  visitorCard: {
    marginBottom: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  }
});
