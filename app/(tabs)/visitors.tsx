import { router, useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { ActivityIndicator, Avatar, Card, Searchbar, Surface, Text, TouchableRipple } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { api } from '../../src/services/api/MockApi';
import { Visitor } from '../../src/types';

export default function VisitorsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [visitors, setVisitors] = useState<Visitor[]>([]);
  const [filteredVisitors, setFilteredVisitors] = useState<Visitor[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await api.getVisitors();
      setVisitors(data);
      setFilteredVisitors(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
        loadData();
    }, [])
  );

  const onChangeSearch = (query: string) => {
      setSearchQuery(query);
      if (!query) {
          setFilteredVisitors(visitors);
          return;
      }
      const lower = query.toLowerCase();
      const filtered = visitors.filter(v => 
        v.name.toLowerCase().includes(lower) || 
        v.vehiclePlate.toLowerCase().includes(lower) ||
        v.targetUnit.toLowerCase().includes(lower)
      );
      setFilteredVisitors(filtered);
  };

  const getStatusColor = (status: string) => {
      switch(status) {
          case 'CHECKED_IN': return '#FF6B2C'; // Orange theme
          case 'EXPECTED': return '#3B82F6'; // Blue
          case 'CHECKED_OUT': return '#9e9e9e'; // Grey
          case 'EXPIRED': return '#EF4444'; // Red
          default: return '#9e9e9e';
      }
  }

  const renderItem = ({ item }: { item: Visitor }) => (
    <Surface style={styles.card} elevation={1}>
        <TouchableRipple onPress={() => router.push({ pathname: '/visitor-details', params: { id: item.id } })} rippleColor="rgba(0, 0, 0, .1)">
            <View>
                <Card.Title
                    title={item.name}
                    titleStyle={{ fontWeight: '600', color: '#1E293B' }}
                    subtitle={`${item.vehiclePlate} • ${item.targetUnit}`}
                    subtitleStyle={{ color: '#64748B' }}
                    left={(props) => (
                        <Avatar.Text 
                            {...props} 
                            size={48} 
                            label={item.name.substring(0,2).toUpperCase()} 
                            style={{ backgroundColor: item.status === 'CHECKED_IN' ? '#FFF3ED' : '#F1F5F9' }}
                            color={item.status === 'CHECKED_IN' ? '#E85D1F' : '#475569'}
                        />
                    )}
                    right={(props) => (
                        <View style={{ marginRight: 16 }}>
                            <Text 
                                style={[
                                    styles.statusText, 
                                    { color: getStatusColor(item.status) }
                                ]}
                            >
                                {item.status.replace('_', ' ')}
                            </Text>
                        </View>
                    )}
                />
                <Card.Content>
                    <View style={styles.cardRow}>
                        <Text variant="bodySmall" style={{ color: '#64748B' }}>Type: {item.visitorType}</Text>
                        {item.checkInTime && <Text variant="bodySmall" style={{ color: '#0F172A' }}>In: {new Date(item.checkInTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</Text>}
                    </View>
                </Card.Content>
            </View>
        </TouchableRipple>
    </Surface>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text variant="headlineSmall" style={{ fontWeight: '700', color: '#1E293B' }}>Visitor Log</Text>
      </View>
      <View style={styles.searchContainer}>
        <Searchbar
            placeholder="Search name, plate, unit..."
            onChangeText={onChangeSearch}
            value={searchQuery}
            style={styles.searchBar}
            inputStyle={{ color: '#1E293B' }}
            iconColor="#64748B"
            elevation={0}
        />
      </View>

      {loading ? (
          <ActivityIndicator style={{ marginTop: 40 }} />
      ) : (
          <FlatList
            data={filteredVisitors}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.list}
            ListEmptyComponent={<Text style={{ textAlign: 'center', marginTop: 40, color: '#94A3B8' }}>No visitors found matching your search</Text>}
          />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
      paddingHorizontal: 20,
      paddingVertical: 16,
      backgroundColor: '#FFFFFF',
  },
  searchContainer: {
      paddingHorizontal: 20,
      paddingBottom: 12,
      backgroundColor: '#FFFFFF',
  },
  searchBar: {
      backgroundColor: '#FFF8F3',
      borderRadius: 12,
      height: 48,
      borderWidth: 1,
      borderColor: '#FFE5D9',
  },
  list: {
      padding: 20,
      paddingTop: 8,
  },
  card: {
      marginBottom: 12,
      backgroundColor: '#FFFFFF',
      borderRadius: 16,
      overflow: 'hidden',
  },
  cardRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 4,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
  }
});
