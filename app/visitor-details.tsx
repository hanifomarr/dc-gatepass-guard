import { useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';
import { ActivityIndicator, Avatar, Button, Chip, Divider, List, Surface, Text } from 'react-native-paper';
import { useAuth } from '../src/contexts/AuthContext';
import { api } from '../src/services/api/MockApi';
import { Visitor } from '../src/types';

export default function VisitorDetailsScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [visitor, setVisitor] = useState<Visitor | null>(null);
  const [processing, setProcessing] = useState(false);
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, we might fetch detail by ID or pass data via params.
    // Here we fetch list and find (simple mock approach)
    const loadData = async () => {
        const visitors = await api.getVisitors();
        const found = visitors.find(v => v.id === id);
        setVisitor(found || null);
        setLoading(false);
    }
    loadData();
  }, [id]);

  const handleCheckOut = async () => {
      if (!visitor) return;
      try {
          await api.checkOut(visitor.id);
          router.back();
      } catch (e) {
          console.error(e);
      } finally {
          setProcessing(false);
      }
  }

  if (loading) return <View style={styles.container}><Text>Loading...</Text></View>;
  if (!visitor) return <View style={styles.container}><ActivityIndicator style={{ marginTop: 40 }} /></View>;

  return (
    <View style={styles.container}>
      <StatusBar style={Platform.OS === 'ios' ? 'light' : 'dark'} />
      <View style={styles.headerBackground}>
          <Text style={styles.headerTitle}>Visitor Details</Text>
      </View>
      
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.profileHeader}>
            <Avatar.Text 
                size={80} 
                label={visitor.name.substring(0,2).toUpperCase()} 
                style={{ backgroundColor: visitor.status === 'CHECKED_IN' ? '#FFF3ED' : '#F1F5F9', marginBottom: 16 }}
                color={visitor.status === 'CHECKED_IN' ? '#E85D1F' : '#475569'}
            />
            <Text variant="headlineMedium" style={{ fontWeight: '700', color: '#1E293B', textAlign: 'center' }}>{visitor.name}</Text>
            <View style={{ marginTop: 8 }}>
                 <Chip 
                    textStyle={{ color: visitor.status === 'CHECKED_IN' ? '#E85D1F' : '#475569', fontWeight: '600' }}
                    style={{ backgroundColor: visitor.status === 'CHECKED_IN' ? '#FFF3ED' : '#F1F5F9' }}
                >
                    {visitor.status.replace('_', ' ')}
                </Chip>
            </View>
        </View>

        <Surface style={styles.card} elevation={1}>
            <List.Item
                title="Vehicle Plate"
                description={visitor.vehiclePlate}
                left={props => <List.Icon {...props} icon="car" color="#64748B" />}
                titleStyle={styles.listTitle}
                descriptionStyle={styles.listDesc}
            />
            <Divider />
            <List.Item
                title="Target Unit"
                description={visitor.targetUnit}
                left={props => <List.Icon {...props} icon="home" color="#64748B" />}
                titleStyle={styles.listTitle}
                descriptionStyle={styles.listDesc}
            />
            <Divider />
            <List.Item
                title="Visitor Type"
                description={visitor.visitorType}
                left={props => <List.Icon {...props} icon="account-badge" color="#64748B" />}
                titleStyle={styles.listTitle}
                descriptionStyle={styles.listDesc}
            />
             <Divider />
            <List.Item
                title="Check In Time"
                description={visitor.checkInTime ? new Date(visitor.checkInTime).toLocaleString() : '-'}
                left={props => <List.Icon {...props} icon="clock-in" color="#64748B" />}
                titleStyle={styles.listTitle}
                descriptionStyle={styles.listDesc}
            />
             <Divider />
            <List.Item
                title="Check Out Time"
                description={visitor.checkOutTime ? new Date(visitor.checkOutTime).toLocaleString() : '-'}
                left={props => <List.Icon {...props} icon="clock-out" color="#64748B" />}
                titleStyle={styles.listTitle}
                descriptionStyle={styles.listDesc}
            />
             <Divider />
             <List.Item
                title="Contact"
                description={visitor.mobileNumber || "N/A"}
                left={props => <List.Icon {...props} icon="phone" color="#64748B" />}
                titleStyle={styles.listTitle}
                descriptionStyle={styles.listDesc}
            />
        </Surface>

        {visitor.status === 'CHECKED_IN' && (
             <Button 
                mode="contained" 
                onPress={handleCheckOut} 
                style={styles.button} 
                buttonColor="#EF4444"
                contentStyle={{ height: 56 }}
                labelStyle={{ fontSize: 16, fontWeight: 'bold' }}
                loading={processing}
            >
                Check Out Visitor
             </Button>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F3',
  },
  headerBackground: {
      backgroundColor: '#FFFFFF',
      paddingTop: Platform.OS === 'ios' ? 20 : 40,
      paddingBottom: 16,
      alignItems: 'center',
      borderBottomWidth: 1,
      borderBottomColor: '#F1F5F9',
  },
  headerTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: '#0F172A',
  },
  content: {
    padding: 24,
  },
  profileHeader: {
      alignItems: 'center',
      marginBottom: 32,
  },
  card: {
      borderRadius: 16,
      backgroundColor: '#FFFFFF',
      overflow: 'hidden',
      marginBottom: 32,
  },
  listTitle: {
      color: '#64748B',
      fontSize: 14,
  },
  listDesc: {
      color: '#0F172A',
      fontWeight: '600',
      fontSize: 16,
  },
  button: {
      borderRadius: 12,
  }
});
